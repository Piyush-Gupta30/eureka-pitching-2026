from pydantic import BaseModel, Field
from typing import List, Optional

class TeamMemberSchema(BaseModel):
    name: str = Field(..., example="Jane Smith", description="Full name of team member")
    email: str = Field(..., example="jane@example.com", description="Email address")
    phone: str = Field(..., example="+91 98765 43210", description="Contact number")
    education: str = Field(..., example="Diploma CS 3rd Year", description="Education/branch details")
    college: str = Field(..., example="VBVP Polytechnic", description="College/Institute name")

class RegistrationRequest(BaseModel):
    eureka_team_id: str = Field(..., example="EUR-10492", description="Eureka Team ID received from Official E-Cell IIT Bombay Portal")
    team_name: str = Field(..., example="Apex Innovations", description="Startup / Team Name")
    elevator_pitch: str = Field(..., example="AI-driven waste management system", description="Brief problem statement or elevator pitch")
    leader_name: str = Field(..., example="John Doe", description="Team Leader Full Name")
    leader_email: str = Field(..., example="leader@example.com", description="Team Leader Email Address")
    leader_phone: str = Field(..., example="+91 98765 12345", description="Team Leader Phone Number")
    leader_education: str = Field(..., example="Diploma CS 3rd Year", description="Team Leader Education")
    leader_college: str = Field(..., example="Vidyavardhini Bhausaheb Vartak Polytechnic", description="Team Leader College Name")
    additional_members: Optional[List[TeamMemberSchema]] = Field(default=[], description="List of additional team members (0 to 3 members)")

class RegistrationResponse(BaseModel):
    status: str
    team_id: int
    eureka_team_id: str
    campus_pass_code: str
    message: str

class StatsResponse(BaseModel):
    total_teams_registered: int
    total_participants: int
    unique_colleges_represented: int
