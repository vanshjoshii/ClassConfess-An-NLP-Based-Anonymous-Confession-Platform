@echo off
REM Start Node.js backend
cd /d %~dp0
cd ClassConfess-Backend
start cmd /k "npm run dev"

REM Start Python moderation service
cd moderation-service
start cmd /k "python app.py"

REM Start frontend
cd ..\..\ClassConfess-Frontend
start cmd /k "npm run dev"

echo All services started in separate terminals.
pause
