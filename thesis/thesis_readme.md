# Thesis — Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks for Personalized Reproductive Health Informatics

**Supervisor:** Ameur Khadidja  
**Degree:** Master 2 in Computer Science — Specialization: Computer Science Fundamentals  
**University:** Kasdi Merbah University, Ouargla — Academic Year 2025–2026

---

## Compile & Export PDF

**Full build (from scratch):**
```bash
cd /home/dev/beat/thesis
pdflatex main.tex      # pass 1 — generates .aux, .toc, .lot, .lof
biber main             # resolves bibliography citations
pdflatex main.tex      # pass 2 — inserts references
pdflatex main.tex      # pass 3 — settles cross-references, TOC page numbers
```

Output: `thesis/main.pdf` (64 pages)

**Why 3 pdflatex passes?**  
LaTeX is a multi-pass system. Pass 1 writes label positions to `.aux`. Pass 2 reads them back. Pass 3 settles any forward references that moved after pass 2 inserted content. Biber runs between passes to resolve `.bib` entries into `.bbl`.

---

## View PDF

```bash
xdg-open /home/dev/beat/thesis/main.pdf   # Linux desktop
cp thesis/main.pdf ~/Desktop/thesis.pdf   # copy to Desktop (SSH)
```

Or: GitHub repo → `thesis/main.pdf` → **Download**

---

## LaTeX Structure & Key Commands

### Document class
```latex
\documentclass[12pt,a4paper,twoside]{report}
```
`report` class supports `\chapter`, `\section`, `\subsection`. Correct for theses and long documents.

### Packages used
| Package | Purpose |
|---|---|
| `biblatex` + `biber` | Bibliography management (IEEE style) |
| `hyperref` | Clickable links and PDF metadata |
| `cleveref` | Smart cross-references (`\cref{label}`) |
| `glossaries` | Acronyms list (e.g. `\gls{llm}`) |
| `booktabs` | Professional tables (`\toprule`, `\midrule`, `\bottomrule`) |
| `tabularx` | Auto-width table columns |
| `adjustbox` | Scale wide tables to fit page width |
| `graphicx` | Include images (`\includegraphics`) |
| `geometry` | Page margins |
| `appendix` | Appendix formatting with TOC entry |

### Key syntax
```latex
\chapter{Title}              % numbered chapter
\section{Title}              % numbered section
\subsection{Title}           % subsection
\label{ch:name}              % set a label for cross-referencing
\cref{ch:name}               % smart reference → "Chapter 3"
\cite{BibKey2024}            % in-text citation
\gls{llm}                    % acronym (auto-expands on first use)
\textbf{bold}  \textit{italic}  \texttt{monospace}
\vspace{1cm}                 % vertical space
\noindent\rule{\textwidth}{0.5pt}  % horizontal rule

% Professional table
\begin{table}[H]
\centering
\caption{My table}
\label{tab:name}
\begin{tabularx}{\textwidth}{lX}
\toprule
Col1 & Col2 \\
\midrule
A    & B    \\
\bottomrule
\end{tabularx}
\end{table}

% Wide table — auto-scale to fit page
\begin{adjustbox}{max width=\textwidth}
\begin{tabular}{llll}
\hline
...
\end{tabular}
\end{adjustbox}

% Figure with image
\begin{figure}[H]
\centering
\includegraphics[width=0.8\textwidth]{figures/myimage.png}
\caption{My caption}
\label{fig:name}
\end{figure}

% Bibliography entry in references.bib
@article{AuthorYYYYKeyword,
  title   = {Full title},
  author  = {Last, First and Last2, First2},
  journal = {Journal Name},
  year    = {2025},
  volume  = {10},
  pages   = {1--20},
  doi     = {10.xxxx/xxxxx}
}
```

### Adding a new chapter
1. Create `thesis/chapters/chapterN.tex`
2. Start with `\chapter{Title}\label{ch:label}`
3. Add `\input{chapters/chapterN}` in `main.tex` at the correct position
4. Run full 3-pass build

---

## File Structure

```
thesis/
├── main.tex                     # Root — packages, metadata, chapter order
├── references.bib               # All bibliography entries (165+ entries)
├── main.pdf                     # Compiled output
├── Makefile                     # Optional: run `make` instead of 3 commands
├── figures/
│   └── univ-logo.png            # University logo (title page only)
└── chapters/
    ├── titlepage.tex            # Title page (logo, degree, author, jury)
    ├── dedication.tex           # Dedication
    ├── acknowledgments.tex      # Acknowledgments
    ├── abstract.tex             # Abstract (English + French)
    ├── chapter1.tex             # General Introduction
    ├── chapter2.tex             # Chapter 1: State of the Art
    ├── chapter3.tex             # Chapter 2: Proposed Architecture (Nabda Engine)
    ├── chapter4.tex             # Chapter 3: Secure Data Modeling & RLS
    ├── chapter6.tex             # Chapter 4: Experiments and Evaluation
    ├── chapter_results.tex      # Results and Discussion
    ├── chapter7.tex             # Conclusion and Future Work
    ├── appendix.tex             # Appendix A: Database Migration Scripts
    └── appendix_llm_review.tex  # Appendix B: LLM Systematic Review (50 papers)
```

---

## Changes Made in This Session

### Thesis title updated
```
OLD: NABDA: An AI-Powered Women's Health Tracking Platform
NEW: Evaluating the Efficacy of LLM-Driven Context Injection and RAG
     Frameworks for Personalized Reproductive Health Informatics
```

### Full restructure per supervisor proposal (Ameur Khadidja)

| Old structure | New structure |
|---|---|
| Ch1: General Intro (O1–O6) | General Intro: tracking-to-intelligence gap, O1–O4, RQ1–RQ3 |
| Ch2: Literature Review | **Ch1**: State of the Art — AI in maternal care, coded communication |
| Ch3: Analysis & Specification | **Ch2**: Proposed Architecture — Nabda Engine, RAG pipeline |
| Ch4: System Design & Architecture | **Ch3**: Secure Data Modeling — RLS + context aggregation |
| Ch5: Implementation | Removed (absorbed into Ch2 & Ch3) |
| Ch6: Testing & Evaluation | **Ch4**: Experiments and Evaluation |
| _(none)_ | **NEW**: Results & Discussion — RQ1–RQ3, benchmarks vs literature |
| Ch7: Conclusion | Updated: validates hypothesis, SLM future direction, API/sensor limitations |

### Title page redesigned (one page, professional)
- Tighter spacing, full-width `\rule` separators
- `\tabular*{\textwidth}` for author/supervisor alignment
- Jury table with Grade column
- Specialization: Computer Science Fundamentals
- Supervisor: Ameur Khadidja

### Abstract rewritten
Focus on 57% efficacy consensus, 0.94 AUC target, RAG vs zero-shot, RLS isolation.

### Bibliography
- 30 new entries added (LLM reproductive health literature, 2023–2026)
- Duplicate `thirunavukarasu2023large` removed (kept `Thirunavukarasu2023Large`)
- Appendix B added: systematic review of 50 papers on context injection

### Code and diagrams stripped
All `lstlisting`, `tikzpicture`, and LaTeX-drawn UX mockups removed from Chs 3–5 and appendix. Kept: university logo (`\includegraphics`).

### LaTeX errors fixed
```latex
% report class does not define these book-class commands — fixed with:
\providecommand{\frontmatter}{}
\providecommand{\mainmatter}{}
\providecommand{\backmatter}{}
```

### Final state
- **64 pages**, 0 errors, 0 LaTeX warnings
- PDF: `thesis/main.pdf`

---

## Quick rebuild

```bash
cd /home/dev/beat/thesis && pdflatex main.tex && biber main && pdflatex main.tex && pdflatex main.tex
```
