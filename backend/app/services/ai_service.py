import json
import re

from anthropic import Anthropic

from app.config import settings
from app.prompts.analysis_prompt import SYSTEM_PROMPT as ANALYSIS_PROMPT
from app.prompts.scoring_prompt import SYSTEM_PROMPT as SCORING_PROMPT

client = Anthropic(
    base_url=settings.anthropic_base_url,
    api_key=settings.anthropic_auth_token,
)

_analysis_cache: dict[int, dict] = {}


def _call_model(system_prompt: str, user_message: str, max_tokens: int = 4000) -> str:
    response = client.messages.create(
        model=settings.anthropic_model,
        system=system_prompt,
        messages=[{"role": "user", "content": user_message}],
        max_tokens=max_tokens,
        temperature=0.7,
    )
    # DeepSeek models return ThinkingBlock + TextBlock; pick the actual text block
    for block in response.content:
        if hasattr(block, "text"):
            return block.text
    # Fallback: try the first block's text, or empty string
    return getattr(response.content[0], "text", "")


def _extract_json(text: str) -> dict:
    text = text.strip()
    # Remove markdown code fences if present
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    # Try to find JSON object in case model added extra text around it
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        text = match.group(0)
    return json.loads(text)


def analyze_poem(poem_data: dict, refresh: bool = False) -> dict:
    poem_id = poem_data["id"]
    if not refresh and poem_id in _analysis_cache:
        return _analysis_cache[poem_id]

    user_message = f"""请分析下面这首古诗：

诗题：《{poem_data['title']}》
作者：{poem_data['author']}（{poem_data['dynasty']}）
全文：
{poem_data['content']}

背景提示：{poem_data.get('annotation', '')}"""

    text = _call_model(ANALYSIS_PROMPT, user_message, max_tokens=4000)
    result = _extract_json(text)
    result["poem_id"] = poem_id
    result["title"] = poem_data["title"]
    result["author"] = poem_data["author"]
    result["dynasty"] = poem_data["dynasty"]
    result["content"] = poem_data["content"]

    _analysis_cache[poem_id] = result
    return result


def score_writing(original_poem: dict, user_content: str) -> dict:
    user_message = f"""小朋友仿写了下面这首诗：

原诗《{original_poem['title']}》by {original_poem['author']}：
{original_poem['content']}

小朋友的仿写作品：
{user_content}

请给小朋友打分和点评。"""

    text = _call_model(SCORING_PROMPT, user_message, max_tokens=2000)
    return _extract_json(text)
