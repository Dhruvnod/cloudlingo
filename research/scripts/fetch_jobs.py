"""Fetch live AI/ML engineer postings from public Greenhouse, Lever and Ashby job-board APIs.

Usage: python -I fetch_jobs.py <out_dir>
Writes <out_dir>/postings.jsonl (one posting per line) and prints a per-board summary.
"""
import html
import json
import re
import sys
import urllib.request

GREENHOUSE = [
    "anthropic", "databricks", "scaleai", "glean", "robotsandpencils", "nimblegravity",
    "coderoad", "postman", "airtable", "instacart", "gitlab", "elastic", "grammarly",
    "twilio", "mongodb", "cloudflare", "datadog", "figma", "stripe", "samsara", "hubspot",
]
LEVER = ["mistral", "100ms", "palantir", "spotify", "shieldai", "zeta", "highspot", "jobgether"]
ASHBY = [
    "openai", "perplexity", "cohere", "notion", "ramp", "linear", "replit", "elevenlabs",
    "langchain", "pinecone", "sarvam", "writer", "harvey", "decagon", "sierra",
]

TITLE_RE = re.compile(
    r"(machine learning engineer|ml engineer|\bai engineer|applied ai|llm|genai|generative ai"
    r"|ai/ml engineer|applied scientist|ai developer)", re.I)
EXCLUDE_RE = re.compile(r"(manager|director|head of|principal|staff|distinguished|intern|recruit|sales|account|product designer|vp\b)", re.I)

UA = {"User-Agent": "Mozilla/5.0 (job-skills-research)"}


def get_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


def strip_html(s):
    s = html.unescape(s or "")
    s = re.sub(r"<(br|/p|/li|/h\d)[^>]*>", "\n", s, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    return re.sub(r"[ \t]+", " ", re.sub(r"\n\s*\n+", "\n", s)).strip()


def greenhouse(board):
    data = get_json(f"https://boards-api.greenhouse.io/v1/boards/{board}/jobs?content=true")
    for j in data.get("jobs", []):
        yield {
            "title": j.get("title", ""),
            "location": (j.get("location") or {}).get("name", ""),
            "url": j.get("absolute_url", ""),
            "text": strip_html(j.get("content", "")),
        }


def lever(company):
    data = get_json(f"https://api.lever.co/v0/postings/{company}?mode=json")
    for j in data:
        lists = "\n".join(
            f"{l.get('text', '')}\n{strip_html(l.get('content', ''))}" for l in j.get("lists", []))
        yield {
            "title": j.get("text", ""),
            "location": (j.get("categories") or {}).get("location", ""),
            "url": j.get("hostedUrl", ""),
            "text": strip_html(j.get("description", "")) + "\n" + lists + "\n" + strip_html(j.get("additional", "")),
        }


def ashby(board):
    data = get_json(f"https://api.ashbyhq.com/posting-api/job-board/{board}")
    for j in data.get("jobs", []):
        yield {
            "title": j.get("title", ""),
            "location": j.get("location", ""),
            "url": j.get("jobUrl", ""),
            "text": j.get("descriptionPlain") or strip_html(j.get("descriptionHtml", "")),
        }


def main():
    out_dir = sys.argv[1]
    sources = [(b, greenhouse) for b in GREENHOUSE] + [(c, lever) for c in LEVER] + [(b, ashby) for b in ASHBY]
    kept = 0
    with open(f"{out_dir}/postings.jsonl", "w", encoding="utf-8") as f:
        for name, fn in sources:
            try:
                jobs = list(fn(name))
            except Exception as e:  # board missing, renamed, or blocked
                print(f"{name:18} ERROR {type(e).__name__}: {str(e)[:60]}")
                continue
            matched = [j for j in jobs if TITLE_RE.search(j["title"]) and not EXCLUDE_RE.search(j["title"])]
            print(f"{name:18} total={len(jobs):4} matched={len(matched)}")
            for j in matched:
                j["company"] = name
                f.write(json.dumps(j, ensure_ascii=False) + "\n")
                kept += 1
    print("kept", kept)


if __name__ == "__main__":
    main()
