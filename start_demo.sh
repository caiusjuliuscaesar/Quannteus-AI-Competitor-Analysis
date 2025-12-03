#!/bin/bash

# Kill any existing processes on ports 8001 and 5173
fuser -k 8001/tcp > /dev/null 2>&1
fuser -k 5173/tcp > /dev/null 2>&1

echo "Starting Backend on port 8001..."
cd backend
source venv/bin/activate
nohup uvicorn main:app --reload --port 8001 > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend started (PID: $BACKEND_PID). Logs in backend.log"

cd ../frontend
echo "Starting Frontend on port 5173..."
nohup npm run dev -- --port 5173 > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend started (PID: $FRONTEND_PID). Logs in frontend.log"

echo "=================================================="
echo "Demo is running!"
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:8001"
echo "=================================================="
echo "Press Ctrl+C to stop servers..."

# Wait for user to press Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
