import sqlite3
import os
from typing import List, Dict, Any, Optional
from datetime import datetime

DB_FILE = os.path.join(os.path.dirname(__file__), "eureka_pitching.db")

def get_db_connection():
    """Create and return a SQLite database connection with dictionary rows."""
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize SQLite database tables for teams and team members."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create Teams Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS teams (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        eureka_team_id TEXT UNIQUE NOT NULL,
        team_name TEXT NOT NULL,
        elevator_pitch TEXT NOT NULL,
        leader_name TEXT NOT NULL,
        leader_email TEXT NOT NULL,
        leader_phone TEXT NOT NULL,
        leader_education TEXT NOT NULL,
        leader_college TEXT NOT NULL,
        member_count INTEGER NOT NULL DEFAULT 1,
        campus_pass_code TEXT UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Create Team Members Table (for additional members 2, 3, 4)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS team_members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        team_id INTEGER NOT NULL,
        member_number INTEGER NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        education TEXT NOT NULL,
        college TEXT NOT NULL,
        FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE
    );
    """)

    conn.commit()
    conn.close()

def generate_campus_pass_code(eureka_team_id: str) -> str:
    """Generate a unique campus pass verification code."""
    suffix = eureka_team_id.replace("EUR-", "").replace("eur-", "").upper()
    return f"EUR-2026-PASS-{suffix}"

def create_team_registration(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Save a new team registration and additional members to SQLite.
    Returns registration summary dictionary.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    eureka_id = data["eureka_team_id"].strip()
    campus_pass = generate_campus_pass_code(eureka_id)

    try:
        # Insert main team & leader
        cursor.execute("""
        INSERT INTO teams (
            eureka_team_id, team_name, elevator_pitch,
            leader_name, leader_email, leader_phone,
            leader_education, leader_college, member_count,
            campus_pass_code
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            eureka_id,
            data["team_name"].strip(),
            data["elevator_pitch"].strip(),
            data["leader_name"].strip(),
            data["leader_email"].strip(),
            data["leader_phone"].strip(),
            data["leader_education"].strip(),
            data["leader_college"].strip(),
            data.get("member_count", 1),
            campus_pass
        ))

        team_db_id = cursor.lastrowid

        # Insert additional members if any
        additional_members = data.get("additional_members", [])
        for idx, member in enumerate(additional_members, start=2):
            cursor.execute("""
            INSERT INTO team_members (
                team_id, member_number, name, email, phone, education, college
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (
                team_db_id,
                idx,
                member["name"].strip(),
                member["email"].strip(),
                member["phone"].strip(),
                member["education"].strip(),
                member["college"].strip()
            ))

        conn.commit()

        return {
            "status": "success",
            "team_id": team_db_id,
            "eureka_team_id": eureka_id,
            "campus_pass_code": campus_pass,
            "message": "Team registration successfully recorded in SQLite database."
        }

    except sqlite3.IntegrityError as e:
        conn.rollback()
        raise ValueError(f"Team ID '{eureka_id}' is already registered on campus.")
    finally:
        conn.close()

def get_all_teams() -> List[Dict[str, Any]]:
    """Retrieve all registered teams with their members."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM teams ORDER BY id DESC")
    teams_rows = cursor.fetchall()

    results = []
    for team in teams_rows:
        team_dict = dict(team)
        cursor.execute("SELECT member_number, name, email, phone, education, college FROM team_members WHERE team_id = ? ORDER BY member_number", (team_dict["id"],))
        members_rows = cursor.fetchall()
        team_dict["additional_members"] = [dict(m) for m in members_rows]
        results.append(team_dict)

    conn.close()
    return results

def get_team_by_eureka_id(eureka_team_id: str) -> Optional[Dict[str, Any]]:
    """Retrieve a single team by Eureka Team ID or Campus Pass Code."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT * FROM teams WHERE eureka_team_id = ? OR campus_pass_code = ?
    """, (eureka_team_id.strip(), eureka_team_id.strip()))
    team = cursor.fetchone()

    if not team:
        conn.close()
        return None

    team_dict = dict(team)
    cursor.execute("SELECT member_number, name, email, phone, education, college FROM team_members WHERE team_id = ? ORDER BY member_number", (team_dict["id"],))
    members = cursor.fetchall()
    team_dict["additional_members"] = [dict(m) for m in members]

    conn.close()
    return team_dict

def get_database_stats() -> Dict[str, Any]:
    """Calculate platform analytics from SQLite database."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM teams")
    total_teams = cursor.fetchone()[0]

    cursor.execute("SELECT SUM(member_count) FROM teams")
    sum_members = cursor.fetchone()[0] or 0

    cursor.execute("SELECT COUNT(DISTINCT leader_college) FROM teams")
    total_colleges = cursor.fetchone()[0]

    conn.close()
    return {
        "total_teams_registered": total_teams,
        "total_participants": sum_members,
        "unique_colleges_represented": total_colleges
    }
