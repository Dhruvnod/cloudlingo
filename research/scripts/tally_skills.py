"""Tally skills mentioned in the requirements sections of a sample of postings.

Usage: python -I tally_skills.py <postings.jsonl> <comma-separated indices>
"""
import json
import re
import sys

SKILLS = {
    # Programming & CS
    "Python": r"\bpython\b",
    "TypeScript/JavaScript": r"typescript|javascript|node\.?js|\breact\b",
    "SQL": r"\bsql\b",
    "Other lang (Java/Go/Scala/C++/Rust)": r"\bjava\b|\bgolang\b|\bgo\b,|\bscala\b|c\+\+|\brust\b",
    "Data structures & algorithms": r"data structures|algorithm",
    # ML core
    "Classical ML (regression, trees, recsys)": r"scikit|sklearn|xgboost|gradient boost|random forest|regression|classif|recommend|ranking",
    "Statistics / experiments": r"statistic|a/b test|experiment|causal|probabilit",
    "Deep learning": r"deep learning|neural net",
    "PyTorch": r"pytorch|\btorch\b",
    "TensorFlow/JAX/Keras": r"tensorflow|\bjax\b|keras",
    "Transformers / Hugging Face": r"transformer|hugging ?face",
    # LLM
    "LLMs (general)": r"\bllms?\b|large language model|foundation model|generative ai|genai",
    "Prompt engineering": r"prompt",
    "RAG / retrieval": r"\brag\b|retrieval",
    "Embeddings / vector DBs": r"embedding|vector (database|db|search|store)|pinecone|weaviate|faiss|chroma|milvus|pgvector",
    "Agents / tool use": r"\bagent|tool use|tool calling|function calling|\bmcp\b|model context protocol",
    "LLM evaluation": r"\bevals?\b|evaluation",
    "Fine-tuning (LoRA/RLHF/SFT)": r"fine-?tun|\blora\b|\bpeft\b|rlhf|\bsft\b|\bdpo\b",
    "LLM frameworks (LangChain etc.)": r"langchain|langgraph|llamaindex|dspy|crewai|autogen",
    "Guardrails / safety / hallucination": r"guardrail|hallucinat|\bsafety\b|responsible ai",
    # Engineering & MLOps
    "APIs / backend services": r"\bapis?\b|fastapi|flask|backend|microservice",
    "Docker / Kubernetes": r"docker|kubernetes|\bk8s\b|container",
    "Cloud (AWS/GCP/Azure)": r"\baws\b|\bgcp\b|google cloud|azure|sagemaker|bedrock|vertex",
    "Data pipelines (Spark/Airflow/ETL)": r"spark|airflow|kafka|\betl\b|data pipeline|\bdbt\b|snowflake|databricks",
    "Deploying to production": r"production|deploy|ship",
    "Monitoring / MLOps": r"mlops|mlflow|monitor|observability|weights ?& ?biases|\bw&b\b",
    "Testing / CI/CD / Git": r"ci/cd|\btesting\b|unit test|github actions|\bgit\b",
    "System design / scalability": r"system design|distributed|scalab|architect",
    # Non-technical
    "Communication / stakeholders": r"communicat|stakeholder|explain|present",
    "Customer-facing work": r"customer|client",
    "Ownership / ambiguity / startup pace": r"ownership|ambigu|fast-paced|self-starter|autonom",
}

START = re.compile(
    r"(you may be a good fit|you might be a good fit|requirements|(minimum|basic|preferred|required) qualifications"
    r"|what you.ll (bring|need)|what you bring|about you|what we.re looking for|what we look for|what we value"
    r"|what we require|who you are|you have:|you should have|ideal candidate|we.re looking for"
    r"|you will thrive|you.ll thrive|you might thrive)", re.I)
END = re.compile(
    r"(benefits|compensation|salary|pay range|base pay|equal opportunity|we offer|perks|annual salary"
    r"|logistics|how we.re different|about (the )?company|why join)", re.I)
YEARS = re.compile(r"(\d+)\s*\+?\s*(?:-|–|to)?\s*(\d+)?\s*\+?\s*years", re.I)
DEGREE = re.compile(r"\b(bachelor|master|ph\.?d|b\.?s\.|m\.?s\.|degree)", re.I)


def requirements_text(text):
    m = START.search(text)
    if not m:
        return text, "FULL"
    tail = text[m.start():]
    e = END.search(tail, 200)
    return (tail[: e.start()] if e else tail), m.group(0)


def main():
    rows = [json.loads(l) for l in open(sys.argv[1], encoding="utf-8")]
    picks = [rows[int(i)] for i in sys.argv[2].split(",")]
    counts = {k: 0 for k in SKILLS}
    print("SAMPLE")
    for p in picks:
        req, head = requirements_text(p["text"])
        low = req.lower()
        years = [int(m.group(1)) for m in YEARS.finditer(req) if int(m.group(1)) < 20]
        degree = "degree" if DEGREE.search(req) else "-"
        hits = [k for k, rx in SKILLS.items() if re.search(rx, low)]
        for k in hits:
            counts[k] += 1
        p["_hits"] = hits
        print(f"- {p['company']:16} | {p['title'][:55]:55} | {(p['location'] or '')[:22]:22} | "
              f"yrs={min(years) if years else '?':>2} | {degree:6} | sect='{head[:20]}' len={len(req)}")
    n = len(picks)
    # Split into the two role families seen in the sample
    ml = [p for p in picks if re.search(r"machine learning engineer|ml engineer", p["title"], re.I)]
    app = [p for p in picks if p not in ml]
    print(f"\nTALLY  all n={n} | LLM-app engineers n={len(app)} | ML engineers n={len(ml)}")
    for k, v in sorted(counts.items(), key=lambda kv: -kv[1]):
        a = sum(k in p["_hits"] for p in app)
        m = sum(k in p["_hits"] for p in ml)
        print(f"{100 * v // n:3}%  app {100 * a // max(len(app), 1):3}%  ml {100 * m // max(len(ml), 1):3}%  {k}")


if __name__ == "__main__":
    main()
