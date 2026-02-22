# ClassConfess Monorepo

Reddit‑style anonymous confession platform. Frontend (React + Vite + Tailwind), Backend (Node.js + Express + MongoDB), plus Python moderation microservice.

## Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)
- Python 3.8+
- pip

---

## 1. Backend Setup

### Install Node.js dependencies
```
cd ClassConfess-Backend
npm install
```

### Install Python moderation service dependencies
```
cd moderation-service
pip install -r requirements.txt
```

### Start backend (Node.js)
```
npm run dev
```

### Start moderation service (Python)
```
cd moderation-service
python app.py
```

---

## 2. Frontend Setup

### Install dependencies
```
cd ../ClassConfess-Frontend
npm install
```

### Start frontend (Vite)
```
npm run dev
```

---

## 3. Environment Variables

- Backend: Create a `.env` file in `ClassConfess-Backend/` for DB connection, JWT secret, etc.
- Frontend: If needed, create a `.env` file in `ClassConfess-Frontend/` for API URLs.

---

## 4. Running All Services Together

- Start backend (Node.js): `npm run dev` in `ClassConfess-Backend`
- Start moderation service: `python app.py` in `ClassConfess-Backend/moderation-service`
- Start frontend: `npm run dev` in `ClassConfess-Frontend`

You can open three terminals and run each command above in its respective directory.

---

## 5. Current Core Features

- Anonymous pseudonymous users (auto-generated handle e.g. Confessor1234)
- Post confessions with categories
- AI moderation (toxicity filtering via Python service)
- Voting system (upvote / downvote with dynamic score)
- Sorting: New / Top / Hot
- Threaded (nested) comments with inline replies
- Real-time optimistic UI updates (React Query)

Planned / Upcoming:
- Reports & moderation dashboard
- Awards / badges & karma system
- Bookmarks (save for later)
- Search & advanced filters
- Dark / Light theme toggle
- Category sidebar rules & trending widgets

## 6. (Optional) Automation

For advanced users, consider using tools like [concurrently](https://www.npmjs.com/package/concurrently) or [pm2](https://www.npmjs.com/package/pm2) to run multiple services together.

---

## 7. API Summary (Implemented)

Endpoints (partial list):

Confessions:
- GET `/confession/all?sort=new|top|hot&categoryId=...&search=...`
- POST `/confession/create` { confession, category, userId }

Votes:
- POST `/vote/cast` { confessionId?, commentId?, value: 1 | -1 }

Comments:
- POST `/comment/create` { confessionId, comment, parentCommentId? }
- GET `/comment/:confessionId`

Users:
- POST `/user/create`
- POST `/user/login`

## 8. Troubleshooting
- Ensure ports do not conflict (default: backend 3000, frontend 5173, moderation service 5000).
- Check `.env` files for correct configuration.
- If you encounter issues, check each service's logs for errors.

---

## 9. Useful Scripts

### Backend (`ClassConfess-Backend/package.json`):
- `npm run dev` — Start backend with nodemon
- `npm start` — Start backend with node

### Frontend (`ClassConfess-Frontend/package.json`):
- `npm run dev` — Start frontend (Vite)
- `npm run build` — Build frontend
- `npm run preview` — Preview production build

---

## 10. Contributing / Next Steps

Feel free to open issues with suggestions. Priority next: reporting, bookmarks, search.

## 11. Contact
For help, contact the project maintainer.
