from fastapi import FastAPI
from pydantic import BaseModel
from app.services.ai_service import query_groq
from fastapi.responses import FileResponse
from app.services.pdf_service import create_pdf
from fastapi import UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class DraftRequest(BaseModel):
    document_type: str
    details: str

@app.post("/chat")
def chat(request: ChatRequest):
    prompt = f"""
Respond clearly using this format:

Issue:
Relevant Law:
Advice:

User: {request.message}
    """
    result = query_groq(prompt)
    return {"response": result}


@app.post("/draft")
def draft(request: DraftRequest):
    prompt = f"""
You are a professional Nigerian lawyer.

Draft a complete and formal legal document.

Document Type: {request.document_type}

Client Details:
{request.details}

Make it:
- Formal
- Well structured
- Ready to download
- Include headings, clauses, and proper formatting
    """

    result = query_groq(prompt)

    return {"document": result}

@app.post("/draft-pdf")
def draft_pdf(request: DraftRequest):
    text = query_groq(f"Draft a {request.document_type}:\n{request.details}")
    file_path = create_pdf(text)

    return FileResponse(file_path, media_type='application/pdf', filename="document.pdf")

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    content = await file.read()
    text = content.decode("utf-8")

    prompt = f"""
Analyze this legal document and explain:

- Key issues
- Risks
- Advice

{text}
    """

    result = query_groq(prompt)

    return {"analysis": result}