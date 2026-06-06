# Professional NotebookLM Presentation Prompt for Nabda AI (Cover Aligned)

This file contains the final, expanded, and Cover Page-aligned presentation prompt for your thesis defense.

---

## How to Use This in NotebookLM

1. **Upload Your Sources**:
   - Go to [NotebookLM](https://notebooklm.google/).
   - Upload your thesis draft PDF (which includes `titlepage.tex` details), `README.md`, and `presentation_intent.md` as sources.
2. **Execute the Prompt**:
   - Copy the text in the box below and run it.
   - NotebookLM will generate a slide-by-slide guide using the exact cover page structure and technical details.

---

## Detailed NotebookLM Prompt

Copy everything within the box below and paste it into NotebookLM:

```text
You are a senior academic advisor and a world-class presentation designer specializing in AI-driven clinical informatics, reproductive health software architectures, and privacy-preserving multi-tenant systems. 

I have uploaded my Master's thesis materials for my project:
"Nabda AI: Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks for Personalized Reproductive Health Informatics" by Mehiri Oussama (Kasdi Merbah University, Ouargla, 2026).

Your task is to generate a comprehensive, highly detailed, slide-by-slide presentation outline and a professional speaker script for a 15-20 minute Master's thesis defense. The output must be strictly academic, research-oriented, and structured. Avoid high-level product marketing jargon. Focus heavily on scientific rigor, architectural decisions, and empirical metrics.

Structure your response slide-by-slide (from Slide 1 to Slide 19). For EACH slide, you MUST output:
1. [SLIDE NUMBER & TITLE]: A formal, academic title.
2. [VISUAL & LAYOUT CONCEPT]: Precise layout instructions (e.g., comparison tables, architectural diagrams, data flowcharts, matrix structures).
3. [BULLET POINTS FOR THE SLIDE]: High-impact, concise statements using exact terminology (e.g., "Tracking-to-Intelligence Gap", "Hierarchical Context Aggregator", "WHO & ACOG grounding").
4. [SPEAKER NOTES (SCRIPT)]: A fully written, professional script (approx. 120–180 words) written in first-person plural ("We established...", "Our evaluation shows...") representing what I will say to the jury.

Ensure that the slides cover the following concepts in exhaustive detail, pulling relevant numbers and explanations directly from the uploaded source files:

---

### Slide 1: Title & Academic Cover Page (Identical to main.pdf Thesis)
- **Focus**: Match the official cover page layout and metadata from the thesis paper.
- **Layout/Visual Concept**: Structured header with institution names, center title box, two-column presenter/supervisor list, and bottom examiner/jury table.
- **Presenter & Supervisor Metadata**:
  - **University**: Kasdi Merbah University, Ouargla
  - **Faculty**: Faculty of New Technologies of Information and Communication
  - **Department**: Department of Computer Science and Information Technology
  - **Degree**: Master 2 in Computer Science (Computer Science Fundamentals)
  - **Decree Framework**: Prepared within the framework of Ministerial Decree No. 1275 (Start-up / Patent Project) — Project Code: 2025315001
  - **Thesis Research Title**: Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks for Personalized Reproductive Health Informatics
  - **Official Startup Project Title**: "Intelligent Design and Development for Pregnant Woman Companion"
  - **Presented by**: 
    - Mehiri Oussama (Master 2 CS)
    - Elabed Salsabil (5th Yr Paramedical)
    - Rezma Wissal (5th Yr Paramedical)
  - **Supervised by**: Dr. Ameur Khadidja (Supervisor, MCA)
  - **Board of Examiners (Jury)**:
    - Dr. Ameur Khadidja (MCA) — Chair & Supervisor (KMU, Ouargla)
    - Dr. Tarif Amina (MCB) — Examiner (Economic Expert, KMU, Ouargla)
    - Mrs. Maarif Ramla (Economic Partner) — Examiner (Partner Representative)
    - Incubator Representative (KMU Incubator) — Examiner (Incubator Representative)
  - **Academic Year**: 2025–2026
- **Speaker Notes**: Introduce the presentation, welcome the board of examiners, and state the academic context (Decree 1275 startup/patent framework) of this interdisciplinary CS-Paramedical research project.

### Slide 2: Motivation & Clinical Significance
- **Focus**: The critical role of digital health in reproductive informatics.
- **Concepts**: Scale of reproductive data generation; how existing FemTech is limited to passive data logging; and the clinical necessity of moving from tracking to proactive, personalized guidance.

### Slide 3: The Problem Statement (The Tracking-to-Intelligence Gap)
- **Focus**: Defining the central research problem.
- **Concepts**: The "Tracking-to-Intelligence Gap". Illustrate this with a comparison matrix of current commercial applications (e.g., Flo, Clue, Ovia) highlighting their limitations in longitudinal memory, retrieval grounding, contextual reasoning, and native Arabic clinical localization.

### Slide 4: Research Questions (RQ1, RQ2, RQ3)
- **Focus**: The core scientific inquiries guiding this work.
- **Concepts**:
  - RQ1 (Personalization): Can structured longitudinal context injection mitigate model hallucinations and improve personalized feedback?
  - RQ2 (Clinical Accuracy): Can a localized retrieval-augmented knowledge layer ground response accuracy?
  - RQ3 (Data Privacy): Can database-level row-level security (RLS) isolate sensitive clinical data within a multi-tenant LLM orchestrator?

### Slide 5: Research Objectives & System Contributions
- **Focus**: The concrete aims and artifacts of the thesis.
- **Concepts**:
  - O1: Personalization engine using historical cycle/symptom state.
  - O2: Evidence grounding via peer-reviewed guidelines.
  - O3: Secure architectural isolation.
  - System Contributions: C1 (Context Injection Framework - CIF), C2 (RAG-based Medical Knowledge Layer), C3 (Privacy-first Database Architecture), and C4 (The Nabda Platform).

### Slide 6: Literature Review & Research Gap
- **Focus**: How Nabda sits within existing scientific literature.
- **Concepts**: Present a comparative matrix showing existing studies on health chatbots and conversational agents. Group them by personalization level, retrieval mechanism (or lack thereof), and privacy protections to prove the identified research gap.

### Slide 7: High-Level System Architecture
- **Focus**: The technical blueprint of Nabda.
- **Concepts**: The overall flow from User client request -> Next.js frontend -> AI Orchestrator -> parallel processing of the Context Injection Engine, Vector RAG Retrieval, and Supabase Database -> prompt generation -> LLM -> grounded response delivery.

### Slide 8: Personalization Layer: Context Injection Framework (CIF)
- **Focus**: Explain how longitudinal memory is handled.
- **Concepts**: Hierarchical Context Aggregator. Explain how up to 82 rows of raw symptoms, Mood logs, Last Menstrual Period (LMP), and Estimated Date of Delivery (EDD) are structured and formatted dynamically into prompt contexts instead of using simple raw text windows.

### Slide 9: Clinical Grounding Layer: Retrieval-Augmented Generation (RAG)
- **Focus**: Eliminating hallucinations using evidence-based medical consensus.
- **Concepts**: Grounding vector pipeline. Retrieval of obstetric and gynecological clinical guidelines (sourced from WHO and ACOG). Specify retrieval parameters: cosine similarity, top-k=3 chunking, and embedding generation logic.

### Slide 10: Ethical AI & Safety Triage Heuristics
- **Focus**: Crucial clinical safety guardrails built into Nabda.
- **Concepts**: `HealthPromptTemplate` design. Detail the core components: mandatory medical disclaimers, symptom classification logic, triage heuristic rules (low, medium, high risk), and emergency clinical escalation instructions.

### Slide 11: Privacy by Design & Data Security
- **Focus**: Securing sensitive Patient Health Information (PHI).
- **Concepts**: Zero-trust database isolation. Row-Level Security (RLS) policies implemented in PostgreSQL (via Supabase). Explain how access is restricted at the database engine level rather than relying solely on the application layer.

### Slide 12: Experimental Methodology & Evaluation Protocol
- **Focus**: How the framework was scientifically tested.
- **Concepts**: Define the evaluation dimensions. Detail the synthesis of test cases, the clinical correctness rubric, and the automated penetration/leakage testing suite.

### Slide 13: Experimental Results (RQ1) - Personalization Efficacy
- **Focus**: Quantitative evaluation of Context Injection.
- **Concepts**: A/B testing on personalization. Detail the 49 distinct scenarios across 4 patient profiles. Highlight the results: 55% correctness for zero-shot LLM compared to 98% for Nabda's context-injected model (+43 percentage points improvement).

### Slide 14: Experimental Results (RQ2) - Clinical Accuracy & Safety
- **Focus**: Quantitative evaluation of RAG.
- **Concepts**: Evaluation against WHO and ACOG guidelines using a 3-criterion clinical rubric. Highlight the results: GPT-only scoring 60% (9/15 points) vs. GPT + RAG scoring 100% (15/15 points), proving the elimination of factual hallucinations.

### Slide 15: Experimental Results (RQ3) - Security & Isolation
- **Focus**: Quantitative evaluation of RLS data security.
- **Concepts**: High-frequency penetration testing (100 concurrent requests across 7 targeted isolation scenarios). Highlight the results: 100% pass rate (7/7 tests) with exactly zero cross-user data leakage.

### Slide 16: Algorithmic Bias & Fairness Assessment
- **Focus**: Evaluating demographic neutrality.
- **Concepts**: Qualitative assessment of 3 synthetic demographic personas (varying by age, marital status, and geographical location). Demonstrate that Nabda's recommendations adapted only to objective biological health data, passing the fairness evaluation.

### Slide 17: Discussion & Architectural Rationale
- **Focus**: Scientific reasoning for design choices.
- **Concepts**: Why Context Injection + RAG was selected over model fine-tuning (knowledge updates, reference citations, data leakage prevention). Why database RLS is superior to application-layer authorization.

### Slide 18: Research Limitations & Future Work
- **Focus**: Academic self-awareness and future directions.
- **Concepts**:
  - Limitations: Scale of expert clinical validators (author-evaluated), synthetic nature of the bias test personas, and lack of real-world clinical trial deployment.
  - Future Work: Physician-in-the-loop validation, native multi-dialect Arabic support, clinical pilot studies, and fine-tuned domain-specific health LLMs.

### Slide 19: Conclusion & Defense FAQ       Preparation
- **Focus**: Final defense summary and Q&A strategy.
- **Concepts**: Clear, one-sentence answers to RQ1, RQ2, and RQ3. Highlight the core takeaway: Nabda demonstrates the scientific feasibility of transforming reproductive apps from tracker logs to intelligent clinical guidance systems. Include structured preparation answers for typical examiner questions on hallucination metrics, privacy, and clinical evaluation.

---

Generate this detailed academic presentation deck outline and speaker notes now. Ensure that all data points, percentages, framework names, and thesis terminology match the source files exactly.
```
