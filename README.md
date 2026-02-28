# Internet Agent – Live Demo (Step-by-step)

## Setup
```bash
npm i
cp .env.example .env
# put your OPENAI_API_KEY into .env (or export it in your shell)
```

## Run steps (one by one)
```bash
npm run s0   # LLM only (no tools)
npm run s1   # Tool definition (model asks, but we don't execute)
npm run s2   # Tool execution loop (agent = while)
npm run s3   # Guardrails (max iters / allowlist / timeouts / truncation)
npm run s4   # Multi-tool diagnosis (dns + ping + http)
npm run final
```

> Node 18+ recommended (for fetch). On Windows, `ping` flags differ; this demo targets macOS/Linux.
