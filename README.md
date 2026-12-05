# Social Media App

A full-stack social media platform. The backend is a REST API built with FastAPI, and the frontend is a React app. Supports user auth, posts, likes, follows, profiles, and a personalized feed.

**Live Demo:** [Click Here](https://social-media-static-site.onrender.com)
**API Docs:** [Swagger UI](https://social-media-app-gyfi.onrender.com/docs)

> The backend runs on Render's free tier, so the first request after a period of inactivity can take 30-60 seconds.

---

## Tech Stack

**Backend**
- **FastAPI**: web framework
- **SQLModel**: ORM (built on SQLAlchemy + Pydantic)
- **PostgreSQL**: database (hosted on Neon)
- **JWT**: authentication via `python-jose`
- **Bcrypt**: password hashing via `passlib`
- **Docker**: containerization

**Frontend**
- **React** (Vite)
- **React Router**: client-side routing
- **Axios**: API client with token handling
- **Tailwind CSS**: styling

**Deployment**
- **Render**: backend web service and frontend static site
- **Neon**: managed PostgreSQL

---

## Features

- Register and log in (JWT auth, tokens expire after 1 hour)
- Create, edit, and delete your own posts
- Like and unlike posts
- Follow and unfollow users
- Personalized feed (posts from people you follow, or everyone's if you follow nobody)
- User profiles with posts and follower/following counts

---

## API Endpoints

| Route | Method | Auth | Description |
|---|---|---|---|
| `/users/register` | POST | No | Register a new user |
| `/users/login` | POST | No | Log in and receive a JWT token |
| `/users/{user_id}/followers` | GET | No | Get follower count |
| `/users/{user_id}/followed` | GET | No | Get following count |
| `/users/{user_id}/posts` | GET | No | Get all posts by a user |
| `/posts` | POST | Yes | Create a post |
| `/posts/{post_id}` | GET | No | Get a post by ID |
| `/posts/{post_id}` | PATCH | Yes | Update your post |
| `/posts/{post_id}` | DELETE | Yes | Delete your post |
| `/posts/{post_id}/like` | POST | Yes | Like a post |
| `/posts/{post_id}/unlike` | DELETE | Yes | Unlike a post |
| `/posts/{post_id}/likes` | GET | No | Get like count |
| `/follows/{user_id}/follow` | POST | Yes | Follow a user |
| `/follows/{user_id}/unfollow` | DELETE | Yes | Unfollow a user |
| `/feed` | GET | Yes | Paginated feed (includes `liked_by_me` and `followed_by_me`) |

---

## Project Structure

```
.
├── main.py            # FastAPI app, CORS, routers
├── database.py
├── security.py
├── models/
├── routes/
├── requirements.txt
└── frontend/          # React app (Vite)
    └── src/
        ├── api.js
        ├── AuthContext.jsx
        └── pages/
```

---

## Running Locally

### Prerequisites

- Python 3.11+ and Node.js 20+
- A PostgreSQL database URL (e.g. from [Neon](https://neon.tech))

### Backend

1. Clone the repo

```bash
git clone https://github.com/rehmansohail/social_media_app.git
cd social_media_app
```

2. Create a `.env` file in the project root

```env
DATABASE_URL=postgresql://user:password@host/dbname
SECRET_KEY=your_secret_key
```

3. Install and run

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://localhost:8000/docs`.

### Frontend

1. Create `frontend/.env`

```env
VITE_API_URL=http://localhost:8000
```

2. Install and run

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Running the backend with Docker (optional)

```bash
docker build -t social-media-api .
docker run -p 8000:8000 --env-file .env social-media-api
```

---

## Deployment

- **Backend:** Render web service, deployed from `main`.
- **Frontend:** Render static site with Root Directory `frontend`, build command `npm install && npm run build`, publish directory `dist`, and a rewrite rule `/*` to `/index.html`.
- Add the frontend URL to `allow_origins` in `main.py` (CORS).

---

## Environment Variables

| Variable | Where | Description |
|---|---|---|
| `DATABASE_URL` | Backend | PostgreSQL connection string |
| `SECRET_KEY` | Backend | Secret used to sign JWT tokens |
| `VITE_API_URL` | Frontend | Base URL of the backend API |