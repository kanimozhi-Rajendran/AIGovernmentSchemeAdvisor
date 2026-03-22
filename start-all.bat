@echo off
echo Starting Personalized Government Scheme Advisor...
echo.

echo Starting ML Service (Port 5000)...
start cmd /k "cd ml-service && venv\Scripts\activate && python app.py"

timeout /t 3

echo Starting Backend (Port 5001)...
start cmd /k "cd backend && npm run dev"

timeout /t 3

echo Starting Frontend (Port 5173)...
start cmd /k "cd frontend && npm run dev"

echo.
echo All services started!
echo Frontend: http://localhost:5173
echo Backend: http://localhost:5001
echo ML Service: http://localhost:5000
echo.
pause
