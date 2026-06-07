import os
from dotenv import load_dotenv

load_dotenv()

from nabda_ai.rag.pipeline import RAGPipeline

def test_gemini():
    print("Testing Gemini integration...")
    pipeline = RAGPipeline()
    res = pipeline.query("user_123", "Is mild cramping normal in the first trimester?", use_context=False)
    print("Response:", res['response'])

if __name__ == "__main__":
    test_gemini()
