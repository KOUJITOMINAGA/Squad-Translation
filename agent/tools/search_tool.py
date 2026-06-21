import httpx
import re


async def web_search(query: str, max_results: int = 5) -> list[dict]:
    """DuckDuckGo HTML検索（APIキー不要）"""
    url = "https://html.duckduckgo.com/html/"
    headers = {"User-Agent": "Mozilla/5.0 (compatible; WorkAgent/1.0)"}
    async with httpx.AsyncClient(timeout=10.0) as client:
        resp = await client.post(url, data={"q": query}, headers=headers)
        resp.raise_for_status()

    results = []
    # 簡易HTML解析でタイトル・URL・スニペットを抽出
    pattern = re.compile(
        r'<a class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>.*?'
        r'<a class="result__snippet"[^>]*>(.*?)</a>',
        re.DOTALL,
    )
    for i, m in enumerate(pattern.finditer(resp.text)):
        if i >= max_results:
            break
        link = m.group(1)
        title = re.sub(r"<[^>]+>", "", m.group(2)).strip()
        snippet = re.sub(r"<[^>]+>", "", m.group(3)).strip()
        if link.startswith("//duckduckgo.com"):
            continue
        results.append({"title": title, "url": link, "snippet": snippet})
    return results


async def fetch_page_text(url: str, max_chars: int = 3000) -> str:
    """指定URLのページ本文テキストを取得"""
    headers = {"User-Agent": "Mozilla/5.0 (compatible; WorkAgent/1.0)"}
    async with httpx.AsyncClient(timeout=15.0, follow_redirects=True) as client:
        resp = await client.get(url, headers=headers)
        resp.raise_for_status()
    text = re.sub(r"<script[^>]*>.*?</script>", "", resp.text, flags=re.DOTALL)
    text = re.sub(r"<style[^>]*>.*?</style>", "", text, flags=re.DOTALL)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:max_chars]
