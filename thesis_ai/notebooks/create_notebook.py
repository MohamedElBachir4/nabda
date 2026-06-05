import json

code = """\
# Install required package
# !pip install python-pptx

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

def create_presentation():
    prs = Presentation()
    
    # Define slide layouts
    title_slide_layout = prs.slide_layouts[0]
    bullet_slide_layout = prs.slide_layouts[1]
    
    # --- Slide 1: Title ---
    slide = prs.slides.add_slide(title_slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    title.text = "NABDA"
    subtitle.text = "From Passive Tracking to Personalized AI Guidance in Reproductive Health\\n\\nStudent: [Your Name]\\nSupervisor: [Supervisor Name]\\nUniversity: [University Name]\\nYear: 2026"
    
    # --- Slide 2: Motivation ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    shapes = slide.shapes
    title_shape = shapes.title
    body_shape = shapes.placeholders[1]
    title_shape.text = "Motivation: Why Reproductive Health Matters"
    tf = body_shape.text_frame
    tf.text = "Women generate large amounts of reproductive health data."
    p = tf.add_paragraph()
    p.text = "Existing apps mainly record information."
    p = tf.add_paragraph()
    p.text = "Users still struggle to obtain personalized guidance."
    p = tf.add_paragraph()
    p.text = "\\nPatient data flow:\\n1. Tracking -> Storage -> No Intelligence\\n2. Tracking -> Intelligence -> Guidance"
    
    # --- Slide 3: Problem Statement ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "The Tracking-to-Intelligence Gap"
    tf = body_shape.text_frame
    tf.text = "Current applications:"
    p = tf.add_paragraph()
    p.text = "Cycle tracking: ✓ | Symptom logging: ✓"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "Personalized reasoning: Limited | Context-aware AI: Limited | Longitudinal memory: Limited"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "\\nKey Statement:\\nCurrent reproductive health applications collect data but do not fully leverage longitudinal context to provide personalized assistance."
    
    # --- Slide 4: Research Questions ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Research Questions"
    tf = body_shape.text_frame
    tf.text = "RQ1: Can longitudinal context reduce hallucinations and improve personalization?"
    p = tf.add_paragraph()
    p.text = "RQ2: Can retrieval grounding improve clinical correctness?"
    p = tf.add_paragraph()
    p.text = "RQ3: Can privacy-preserving architecture secure sensitive health data?"

    # --- Slide 5: Objectives & Contributions ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Objectives & Contributions"
    tf = body_shape.text_frame
    tf.text = "Objectives:"
    p = tf.add_paragraph(); p.text = "Personalized AI assistant"; p.level = 1
    p = tf.add_paragraph(); p.text = "Clinical grounding"; p.level = 1
    p = tf.add_paragraph(); p.text = "Privacy protection"; p.level = 1
    p = tf.add_paragraph(); p.text = "\\nContributions:"
    p = tf.add_paragraph(); p.text = "C1: Context Injection Framework"; p.level = 1
    p = tf.add_paragraph(); p.text = "C2: RAG-based Medical Knowledge Layer"; p.level = 1
    p = tf.add_paragraph(); p.text = "C3: Privacy-first Architecture"; p.level = 1
    p = tf.add_paragraph(); p.text = "C4: Nabda Platform"; p.level = 1

    # --- Slide 6: Literature Review ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Literature Review"
    tf = body_shape.text_frame
    tf.text = "Comparison:"
    p = tf.add_paragraph(); p.text = "Study A: Personalization (Low) | RAG (No) | Privacy (Partial)"; p.level = 1
    p = tf.add_paragraph(); p.text = "Study B: Personalization (Medium) | RAG (No) | Privacy (Partial)"; p.level = 1
    p = tf.add_paragraph(); p.text = "Nabda: Personalization (High) | RAG (Yes) | Privacy (Yes)"; p.level = 1
    p = tf.add_paragraph(); p.text = "\\nResearch Gap:\\nNo integrated framework combining personalization, retrieval grounding, and privacy protection."

    # --- Slide 7: Proposed Architecture ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Proposed Architecture"
    tf = body_shape.text_frame
    tf.text = "User"
    p = tf.add_paragraph(); p.text = "↓"; p.level = 1
    p = tf.add_paragraph(); p.text = "Frontend"; p.level = 1
    p = tf.add_paragraph(); p.text = "↓"; p.level = 1
    p = tf.add_paragraph(); p.text = "AI Orchestrator"; p.level = 1
    p = tf.add_paragraph(); p.text = "↙        ↓        ↘"; p.level = 1
    p = tf.add_paragraph(); p.text = "Context Injection  |  RAG Engine  |  Database"; p.level = 1
    p = tf.add_paragraph(); p.text = "↘        ↓        ↙"; p.level = 1
    p = tf.add_paragraph(); p.text = "LLM"; p.level = 1
    p = tf.add_paragraph(); p.text = "↓"; p.level = 1
    p = tf.add_paragraph(); p.text = "Response"; p.level = 1

    # --- Slide 8: Context Injection ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Personalization: Context Injection"
    tf = body_shape.text_frame
    tf.text = "Instead of generic prompts ('What should I expect this month?')"
    p = tf.add_paragraph(); p.text = "The system injects:"
    p = tf.add_paragraph(); p.text = "Cycle history"; p.level = 1
    p = tf.add_paragraph(); p.text = "Symptoms"; p.level = 1
    p = tf.add_paragraph(); p.text = "User profile"; p.level = 1
    p = tf.add_paragraph(); p.text = "Previous interactions"; p.level = 1
    p = tf.add_paragraph(); p.text = "\\nUser Data → Context Builder → Prompt"

    # --- Slide 9: RAG ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Clinical Grounding: Retrieval-Augmented Generation"
    tf = body_shape.text_frame
    tf.text = "Problem: LLMs hallucinate."
    p = tf.add_paragraph(); p.text = "Solution: RAG."
    p = tf.add_paragraph(); p.text = "\\nProcess:"
    p = tf.add_paragraph(); p.text = "Question → Retriever → Medical Knowledge Base → LLM → Grounded Response"; p.level = 1
    p = tf.add_paragraph(); p.text = "\\nKey message: The assistant answers using trusted medical sources rather than relying solely on model memory."

    # --- Slide 10: Security Architecture ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Privacy by Design: Security Architecture"
    tf = body_shape.text_frame
    tf.text = "User → Authenticated Session → RLS → Personal Data"
    p = tf.add_paragraph(); p.text = "\\nKey Components:"
    p = tf.add_paragraph(); p.text = "Authentication"; p.level = 1
    p = tf.add_paragraph(); p.text = "Authorization"; p.level = 1
    p = tf.add_paragraph(); p.text = "Row-Level Security (RLS)"; p.level = 1
    p = tf.add_paragraph(); p.text = "Data isolation"; p.level = 1

    # --- Slide 11: Experimental Methodology ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Experimental Methodology"
    tf = body_shape.text_frame
    tf.text = "Evaluation Dimensions:"
    p = tf.add_paragraph(); p.text = "1. Functional evaluation"; p.level = 1
    p = tf.add_paragraph(); p.text = "2. Clinical correctness"; p.level = 1
    p = tf.add_paragraph(); p.text = "3. Personalization quality"; p.level = 1
    p = tf.add_paragraph(); p.text = "4. Security testing"; p.level = 1

    # --- Slide 12: Results Personalization ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Results: Personalization (RQ1)"
    tf = body_shape.text_frame
    tf.text = "Context Injection vs Standard Prompting (49 test scenarios)"
    p = tf.add_paragraph(); p.text = "Standard LLM (Zero-shot): 55% Correct (27/49)"
    p = tf.add_paragraph(); p.text = "Nabda (Context Injected): 98% Correct (48/49)"
    p = tf.add_paragraph(); p.text = "\\nImprovement: +43 percentage points"
    p = tf.add_paragraph(); p.text = "Conclusion: Longitudinal context radically reduces generic/hallucinated advice."

    # --- Slide 13: Results Clinical Grounding ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Results: Clinical Grounding (RQ2)"
    tf = body_shape.text_frame
    tf.text = "Impact of RAG using WHO & ACOG Guidelines (15-point clinical rubric)"
    p = tf.add_paragraph(); p.text = "GPT Only: 60% (9/15 points)"
    p = tf.add_paragraph(); p.text = "GPT + RAG: 100% (15/15 points)"
    p = tf.add_paragraph(); p.text = "\\nConclusion: Retrieval grounding significantly improves factual clinical correctness and safety."

    # --- Slide 14: Results Security ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Results: Security (RQ3)"
    tf = body_shape.text_frame
    tf.text = "Security & Data Isolation Tests"
    p = tf.add_paragraph(); p.text = "Authentication tests passed"
    p = tf.add_paragraph(); p.text = "Row-Level Security (RLS) tests passed"
    p = tf.add_paragraph(); p.text = "Cross-user data isolation tests passed"
    p = tf.add_paragraph(); p.text = "\\nTotal Pass Rate: 100% (7/7 test cases)"
    p = tf.add_paragraph(); p.text = "High-frequency injection (100 iterations) yielded 0 data leaks."

    # --- Slide 15: Discussion & Limitations ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Discussion & Limitations"
    tf = body_shape.text_frame
    tf.text = "Why Nabda Works:"
    p = tf.add_paragraph(); p.text = "Longitudinal context improves personalization."; p.level = 1
    p = tf.add_paragraph(); p.text = "RAG reduces hallucinations."; p.level = 1
    p = tf.add_paragraph(); p.text = "Privacy-first architecture protects sensitive data."; p.level = 1
    p = tf.add_paragraph(); p.text = "\\nLimitations:"
    p = tf.add_paragraph(); p.text = "Limited expert clinical evaluation (scorer was the author)"; p.level = 1
    p = tf.add_paragraph(); p.text = "Limited user sample / personas used for bias test"; p.level = 1
    p = tf.add_paragraph(); p.text = "No large-scale production deployment yet"; p.level = 1

    # --- Slide 16: Conclusion ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Conclusion"
    tf = body_shape.text_frame
    tf.text = "RQ1: Context improved personalized responses."
    p = tf.add_paragraph(); p.text = "RQ2: RAG improved factual grounding."
    p = tf.add_paragraph(); p.text = "RQ3: RLS architecture successfully protected user data."
    p = tf.add_paragraph(); p.text = "\\nFinal Statement:"
    p = tf.add_paragraph(); p.text = "Nabda demonstrates the feasibility of transitioning reproductive health applications from passive tracking systems toward personalized AI-assisted guidance."

    # --- Slide 17: Future Work ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Future Work"
    tf = body_shape.text_frame
    tf.text = "Physician-in-the-loop validation."
    p = tf.add_paragraph(); p.text = "Larger user studies."
    p = tf.add_paragraph(); p.text = "Multilingual support."
    p = tf.add_paragraph(); p.text = "Fine-tuned healthcare models."
    p = tf.add_paragraph(); p.text = "Long-term longitudinal evaluation."

    # --- Slide 18: Thank You ---
    slide = prs.slides.add_slide(title_slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    title.text = "Thank You"
    subtitle.text = "Questions?"

    # --- Slide 19: FAQ Preparation ---
    slide = prs.slides.add_slide(bullet_slide_layout)
    title_shape = slide.shapes.title
    body_shape = slide.shapes.placeholders[1]
    title_shape.text = "Appendix: FAQ Preparation"
    tf = body_shape.text_frame
    tf.text = "Q1: Why choose RAG instead of fine-tuning?"
    p = tf.add_paragraph(); p.text = "Q2: How did you measure hallucinations?"
    p = tf.add_paragraph(); p.text = "Q3: How do you know responses are medically correct?"
    p = tf.add_paragraph(); p.text = "Q4: What are the limitations of your evaluation?"
    p = tf.add_paragraph(); p.text = "Q5: Why is this research and not just software development?"
    p = tf.add_paragraph(); p.text = "Q6: How does Context Injection differ from Retrieval?"
    p = tf.add_paragraph(); p.text = "Q7: Could patient privacy still be compromised?"
    p = tf.add_paragraph(); p.text = "Q8: Why use GPT instead of a healthcare-specific model?"

    # Save presentation
    prs.save('Nabda_Defense_Presentation.pptx')
    print("Presentation generated successfully: Nabda_Defense_Presentation.pptx")

create_presentation()
"""

notebook = {
    "cells": [
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "# Nabda Defense Presentation Generator\n",
                "This notebook automatically generates the PowerPoint slides (`.pptx`) for the thesis defense.\n",
                "Execute the cell below to create `Nabda_Defense_Presentation.pptx`."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [line + "\\n" for line in code.split("\\n")]
        }
    ],
    "metadata": {
        "kernelspec": {
            "display_name": "Python 3",
            "language": "python",
            "name": "python3"
        }
    },
    "nbformat": 4,
    "nbformat_minor": 4
}

with open('/home/dev/beat/thesis_ai/notebooks/generate_presentation.ipynb', 'w') as f:
    json.dump(notebook, f, indent=2)

print("Notebook created.")
