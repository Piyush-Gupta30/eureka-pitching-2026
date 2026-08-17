"""
Export Registered Teams to CSV Spreadsheet
Eureka! Pitching 2026 - E-Cell VBVP x E-Cell IIT Bombay
"""

import csv
import os
import sqlite3
from database import get_db_connection, DB_FILE

EXPORT_CSV_FILE = os.path.join(os.path.dirname(__file__), "registered_teams_export.csv")

def export_teams_to_csv():
    if not os.path.exists(DB_FILE):
        print(f"[!] Database file '{DB_FILE}' does not exist yet. Register teams first.")
        return

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM teams ORDER BY id ASC")
    teams = cursor.fetchall()

    if not teams:
        print("[i] No team registrations found in database.")
        conn.close()
        return

    with open(EXPORT_CSV_FILE, mode="w", newline="", encoding="utf-8") as csv_file:
        fieldnames = [
            "Team Database ID",
            "Eureka Team ID",
            "Campus Pass Code",
            "Team Name",
            "Elevator Pitch",
            "Member Count",
            "Leader Name",
            "Leader Email",
            "Leader Phone",
            "Leader Education",
            "Leader College",
            "Member 2 Details",
            "Member 3 Details",
            "Member 4 Details",
            "Registration Date"
        ]
        writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
        writer.writeheader()

        for team in teams:
            team_dict = dict(team)
            t_id = team_dict["id"]

            # Fetch additional members
            cursor.execute("SELECT member_number, name, email, phone, education, college FROM team_members WHERE team_id = ? ORDER BY member_number", (t_id,))
            members = cursor.fetchall()

            mem_map = {2: "N/A", 3: "N/A", 4: "N/A"}
            for m in members:
                m_dict = dict(m)
                num = m_dict["member_number"]
                mem_map[num] = f"{m_dict['name']} ({m_dict['email']}, {m_dict['phone']}, {m_dict['education']}, {m_dict['college']})"

            writer.writerow({
                "Team Database ID": team_dict["id"],
                "Eureka Team ID": team_dict["eureka_team_id"],
                "Campus Pass Code": team_dict["campus_pass_code"],
                "Team Name": team_dict["team_name"],
                "Elevator Pitch": team_dict["elevator_pitch"],
                "Member Count": team_dict["member_count"],
                "Leader Name": team_dict["leader_name"],
                "Leader Email": team_dict["leader_email"],
                "Leader Phone": team_dict["leader_phone"],
                "Leader Education": team_dict["leader_education"],
                "Leader College": team_dict["leader_college"],
                "Member 2 Details": mem_map[2],
                "Member 3 Details": mem_map[3],
                "Member 4 Details": mem_map[4],
                "Registration Date": team_dict["created_at"]
            })

    conn.close()
    print(f"[✓] Successfully exported {len(teams)} registered team(s) to '{EXPORT_CSV_FILE}'.")

if __name__ == "__main__":
    export_teams_to_csv()
