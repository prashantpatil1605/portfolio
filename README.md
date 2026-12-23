# Prashant Patil — Developer Portfolio

Personal portfolio website built to showcase my **Python Backend**, **FastAPI**, and **Applied AI/ML** projects. Designed with a high-contrast dark-mode UI, a macOS-style developer terminal hero, responsive layout, and smooth CSS/JS motion principles.

**Live Portfolio:** https://github.com/prashantpatil1605/portfolio

---

## Featured Projects

### 1. AegisAI — Agentic Hybrid RAG Console
**Live Demo:** https://aegisai-hybrid-rag.onrender.com  
**API Docs (Swagger UI):** https://aegisai-hybrid-rag.onrender.com/docs  
**Source Code:** https://github.com/prashantpatil1605/aegisai-hybrid-rag

Enterprise-oriented Retrieval-Augmented Generation (RAG) system combining semantic vector search (`pgvector`) and lexical `BM25Okapi` retrieval via **Reciprocal Rank Fusion (RRF, `k=60`)**.
- Evidence grading (`high` / `medium` / `low`) and cross-chunk conflict detection
- Deterministic claim-level grounding verification with source citations
- Sliding-window session memory, audit logging, and stage-wise latency telemetry
- **Tech:** Python, FastAPI, Supabase (`pgvector`), BM25 + RRF, Groq API, PyMuPDF

### 2. ResuMetric — Resume & Job Description Analyzer
**Live Demo:** https://resumetric-resume-analyzer.onrender.com  
**Source Code:** https://github.com/prashantpatil1605/resumetric-resume-analyzer

Interactive resume-to-JD alignment analyzer pairing a deterministic scoring baseline with structured LLM feedback and bullet-point rewrites.
- Weighted hybrid score: **Skill-Alias Matching (`75%`)** + **TF-IDF Cosine Similarity (`25%`)**
- Boundary-aware `SKILL_ALIASES` dictionary with missing and bonus skill extraction
- Visual `Matplotlib` match bar and structured critique via Groq (`qwen/qwen3.8-27b`)
- **Tech:** Python, Gradio, scikit-learn, PyPDF2, Matplotlib, Groq API

---

## Portfolio Highlights
- **Motion Design Principles:** Squash & stretch buttons, anticipation (wind-up) micro-interactions, cursor-spotlight staging on project cards, pose-to-pose scroll reveals, and staggered follow-through transitions.
- **Developer Terminal Hero:** macOS-style terminal window displaying role, core stack, AegisAI status, and internship availability.
- **Recruiter-Friendly UX:** Quick stats overview, project category filtering, one-click email copy, direct resume access, and a Formspree-powered feedback form.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Hosting:** GitHub Pages

## Project Structure
```text
portfolio/
├── index.html   # Page structure, projects & content
├── style.css    # Theme tokens, terminal card, responsive layout & animations
├── script.js    # Scroll reveal, spotlight, filtering & form handling
└── README.md    # Documentation