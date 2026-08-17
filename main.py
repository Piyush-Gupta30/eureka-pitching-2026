import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from typing import List, Dict, Any

from database import (
    init_db,
    create_team_registration,
    get_all_teams,
    get_team_by_eureka_id,
    get_database_stats
)
from schemas import (
    RegistrationRequest,
    RegistrationResponse,
    StatsResponse
)

# Modern FastAPI Lifespan Handler for SQLite DB initialization
@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(
    title="Eureka! Pitching 2026 FastAPI Backend",
    description="Backend API for Eureka! Pitching (E-Cell VBVP x E-Cell IIT Bombay) with SQLite Database.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "database": "SQLite3",
        "competition": "Eureka! Pitching 2026",
        "organizers": "E-Cell VBVP x E-Cell IIT Bombay"
    }

@app.post("/api/register", response_model=RegistrationResponse, status_code=status.HTTP_201_CREATED)
def register_team(payload: RegistrationRequest):
    """
    Register a new team for Eureka! Pitching 2026.
    Saves team leader and additional members into SQLite database.
    """
    total_members = 1 + len(payload.additional_members or [])
    if total_members > 4:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Maximum team size allowed is 4 members (Leader + 3 members)."
        )

    data = payload.model_dump()
    data["member_count"] = total_members

    try:
        result = create_team_registration(data)
        return RegistrationResponse(**result)
    except ValueError as err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(err)
        )
    except Exception as err:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred while saving registration: {str(err)}"
        )

@app.get("/api/teams", response_model=List[Dict[str, Any]])
def list_teams():
    """Retrieve list of all registered teams with their members (For Organizers/Admins)."""
    return get_all_teams()

@app.get("/api/team/{eureka_id}")
def get_team_details(eureka_id: str):
    """Get registration details of a single team by Eureka Team ID or Campus Pass Code."""
    team = get_team_by_eureka_id(eureka_id)
    if not team:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No registration found for ID '{eureka_id}'."
        )
    return team

@app.get("/api/stats", response_model=StatsResponse)
def get_stats():
    """Get competition registration analytics from SQLite."""
    return get_database_stats()

# Serve static web frontend
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.get("/")
def read_root():
    index_file = os.path.join(BASE_DIR, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"message": "Eureka! Pitching API is running."}

@app.get("/styles.css")
def get_css():
    return FileResponse(os.path.join(BASE_DIR, "styles.css"), media_type="text/css")

@app.get("/app.js")
def get_js():
    return FileResponse(os.path.join(BASE_DIR, "app.js"), media_type="application/javascript")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
