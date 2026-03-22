#!/bin/bash

echo "Starting Personalized Government Scheme Advisor..."
echo ""

echo "Starting ML Service (Port 5000)..."
cd ml-service
source venv/bin/activate
python app.py &
ML_PID=$!
cd ..

sleep 3

echo "Starting Backend (Port 5001)..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

sleep 3

echo "Starting Frontend (Port 5173)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "All services started!"
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:5001"
echo "ML Service: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
trap "kill $ML_PID $BACKEND_PID $FRONTEND_PID; exit" INT
wait
