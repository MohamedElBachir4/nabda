# Makefile for Nabda Thesis
# Usage:
#   make          - Build the thesis (full compilation)
#   make quick    - Quick build (single pass, no bibliography)
#   make clean    - Remove auxiliary files
#   make distclean - Remove all generated files including PDF

MAIN = main
TEX = pdflatex
BIB = biber
GLOSSARY = makeglossaries

# Full build with bibliography and glossary
all: $(MAIN).pdf

$(MAIN).pdf: $(MAIN).tex references.bib chapters/*.tex
	$(TEX) $(MAIN)
	$(BIB) $(MAIN)
	$(GLOSSARY) $(MAIN)
	$(TEX) $(MAIN)
	$(TEX) $(MAIN)

# Quick single-pass build
quick:
	$(TEX) $(MAIN)

# Clean auxiliary files
clean:
	rm -f *.aux *.bbl *.bcf *.blg *.fdb_latexmk *.fls *.glg *.glo *.gls
	rm -f *.ist *.lof *.log *.lot *.out *.run.xml *.toc *.acn *.acr *.alg
	rm -f *.lol chapters/*.aux

# Full clean including PDF
distclean: clean
	rm -f $(MAIN).pdf

.PHONY: all quick clean distclean
