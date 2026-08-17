#!/bin/bash
# ==========================================================================
# Eureka! Pitching 2026 - Server Startup Script
# E-Cell VBVP x E-Cell IIT Bombay
# ==========================================================================

echo "============================================================"
echo "🚀 Starting Eureka! Pitching 2026 FastAPI Server & Website"
echo "============================================================"

# Ensure python dependencies are installed
python3 -m pip install -r requirements.txt

# Run main FastAPI application with uvicorn
echo "🌐 Server running on http://127.0.0.1:8000"
echo "📖 API Documentation available at http://127.0.0.1:8000/docs"
echo "------------------------------------------------------------"

python3 main.py
