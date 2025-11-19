from fastapi import FastAPI, HTTPException, Body, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Union
import json

from converter import json_to_toon, toon_to_json

app = FastAPI(
    title="JSON ↔ TOON Converter API",
    description="Bidirectional converter for JSON and TOON formats",
    version="2.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
#  Request Body Models
# -------------------------
class JSONPayload(BaseModel):
    data: Union[dict, list]


class ToonPayload(BaseModel):
    toon: str


# -------------------------
#  Health Check
# -------------------------
@app.get("/", tags=["Health"])
def root():
    return {
        "service": "JSON ↔ TOON Converter",
        "version": "2.0.0",
        "status": "running"
    }


# -------------------------
#  JSON → TOON
# -------------------------
@app.post("/api/json-to-toon", tags=["Conversion"])
def api_json_to_toon(payload: JSONPayload):
    """
    Accept plain JSON and return TOON.
    """
    try:
        toon_output = json_to_toon(payload.data)
        return Response(
            content=toon_output,
            media_type="text/plain"
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------
#  TOON → JSON
# -------------------------
@app.post("/api/toon-to-json", tags=["Conversion"])
def api_toon_to_json(payload: ToonPayload):
    """
    Accept TOON string and return JSON.
    """
    if not payload.toon.strip():
        raise HTTPException(status_code=400, detail="Empty TOON input")

    try:
        json_output = toon_to_json(payload.toon)
        return json_output
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------
#  Local Run
# -------------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
