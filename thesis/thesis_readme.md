# Thesis — NABDA: An AI-Powered Women's Health Tracking Platform

## Compile & Export PDF

**Full build (from scratch):**
```bash
cd /home/dev/beat/thesis
pdflatex main.tex
biber main
pdflatex main.tex
pdflatex main.tex
```

Output: `thesis/main.pdf`

---

## View PDF

**Open locally:**
```bash
xdg-open /home/dev/beat/thesis/main.pdf
```

**Download from GitHub:**
Go to repo → `thesis/main.pdf` → click **Download**

**Copy to Desktop (SSH):**
```bash
cp /home/dev/beat/thesis/main.pdf ~/Desktop/thesis.pdf
```

---

## Structure

| File/Folder | Description |
|---|---|
| `main.tex` | Root LaTeX document |
| `references.bib` | Bibliography entries |
| `chapters/` | All chapter and appendix `.tex` files |
| `figures/` | Images (university logo, etc.) |
| `main.pdf` | Compiled output |

## Chapters

| File | Content |
|---|---|
| `chapter1.tex` | General Introduction |
| `chapter2.tex` | Literature Review & State of the Art |
| `chapter3.tex` | Analysis & Specification |
| `chapter4.tex` | System Design & Architecture |
| `chapter5.tex` | Implementation |
| `chapter6.tex` | Testing & Evaluation |
| `chapter7.tex` | Conclusion & Future Work |
| `appendix.tex` | Database Migration Scripts |
| `appendix_llm_review.tex` | LLM Context Injection Systematic Review |
