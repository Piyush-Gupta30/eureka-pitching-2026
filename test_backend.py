import unittest
import os
import sqlite3
from fastapi.testclient import TestClient

from main import app
from database import init_db, get_db_connection, get_all_teams, get_database_stats

client = TestClient(app)

class TestEurekaBackend(unittest.TestCase):

    def setUp(self):
        """Initialize database before each test."""
        init_db()

    def test_health_check(self):
        """Test health endpoint."""
        response = client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        json_data = response.json()
        self.assertEqual(json_data["status"], "online")
        self.assertEqual(json_data["database"], "SQLite3")

    def test_team_registration_flow(self):
        """Test registering a team via POST /api/register."""
        test_id = f"EUR-TEST-{os.urandom(3).hex().upper()}"
        payload = {
            "eureka_team_id": test_id,
            "team_name": "Quantum Nexus",
            "elevator_pitch": "Next-gen solar energy optimization for smart cities.",
            "leader_name": "Alex Mercer",
            "leader_email": "alex@quantumnexus.tech",
            "leader_phone": "+91 98765 11111",
            "leader_education": "Diploma Electrical 3rd Year",
            "leader_college": "Vidyavardhini Bhausaheb Vartak Polytechnic",
            "additional_members": [
                {
                    "name": "Sarah Connor",
                    "email": "sarah@quantumnexus.tech",
                    "phone": "+91 98765 22222",
                    "education": "Diploma CS 3rd Year",
                    "college": "Vidyavardhini Bhausaheb Vartak Polytechnic"
                },
                {
                    "name": "David Miller",
                    "email": "david@quantumnexus.tech",
                    "phone": "+91 98765 33333",
                    "education": "Diploma IT 2nd Year",
                    "college": "Vidyavardhini Bhausaheb Vartak Polytechnic"
                }
            ]
        }

        # Submit registration
        response = client.post("/api/register", json=payload)
        self.assertEqual(response.status_code, 201)
        res_data = response.json()

        self.assertEqual(res_data["status"], "success")
        self.assertEqual(res_data["eureka_team_id"], test_id)
        self.assertTrue(res_data["campus_pass_code"].startswith("EUR-2026-PASS-"))

        # Verify lookup
        lookup_res = client.get(f"/api/team/{test_id}")
        self.assertEqual(lookup_res.status_code, 200)
        team_info = lookup_res.json()
        self.assertEqual(team_info["team_name"], "Quantum Nexus")
        self.assertEqual(team_info["member_count"], 3)
        self.assertEqual(len(team_info["additional_members"]), 2)

    def test_duplicate_registration_prevented(self):
        """Test that duplicate Eureka Team IDs are rejected."""
        dup_id = f"EUR-DUP-{os.urandom(3).hex().upper()}"
        payload = {
            "eureka_team_id": dup_id,
            "team_name": "Apex Innovations",
            "elevator_pitch": "Smart IoT agriculture sensors.",
            "leader_name": "Rohan Gupta",
            "leader_email": "rohan@apex.io",
            "leader_phone": "+91 91234 56789",
            "leader_education": "Diploma CS",
            "leader_college": "VBVP Polytechnic"
        }

        # First registration -> Success
        r1 = client.post("/api/register", json=payload)
        self.assertEqual(r1.status_code, 201)

        # Duplicate registration -> Error 400
        r2 = client.post("/api/register", json=payload)
        self.assertEqual(r2.status_code, 400)
        self.assertIn("already registered", r2.json()["detail"])

    def test_stats_endpoint(self):
        """Test /api/stats analytics endpoint."""
        response = client.get("/api/stats")
        self.assertEqual(response.status_code, 200)
        stats = response.json()
        self.assertIn("total_teams_registered", stats)
        self.assertIn("total_participants", stats)

if __name__ == "__main__":
    unittest.main()
