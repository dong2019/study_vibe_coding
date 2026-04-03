# study_vibe_coding
这是学习vibe coding的内容，实现前后端的内容完善呀

## 闯关问答游戏

### 后端（Python + FastAPI）
```bash
cd backend
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\uvicorn app.main:app --reload --port 8000
```

### 前端（React + Vite）
```bash
cd frontend
npm i
npm run dev
```

默认前端会通过代理访问后端：
- http://localhost:5173 -> /api/bank
