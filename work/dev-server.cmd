@echo off
set DATABASE_URL=postgresql://postgres:postgres@localhost:5432/athlete50?schema=public
set AUTH_SECRET=development-placeholder-secret-development-placeholder
set AUTH_URL=http://localhost:3000
set NEXT_PUBLIC_APP_URL=http://localhost:3000
"C:\Users\abhij\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" node_modules\next\dist\bin\next dev -p 3000
