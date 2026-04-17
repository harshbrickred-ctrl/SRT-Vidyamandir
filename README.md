# SRT-Vidyamandir: School Website Project

Welcome to **SRT-Vidyamandir**! This is a full-stack website for a school (or educational center) called SRT Vidyamandir. It's built for beginners to learn web development while creating a useful site. As a beginner, you can improve it by adding features like a student portal, admin dashboard, or blog.

## What This Project Is About
- **Purpose:** A digital platform for schools to manage info, courses, events, user accounts, and more. Includes user authentication, data storage, and interactive UI.
- **Tech Stack (Beginner-Friendly):**
  - **Frontend:** React (JavaScript library for interactive websites), Tailwind CSS (styling), Radix UI (components), Axios (API calls).
  - **Backend:** FastAPI (Python framework for APIs), MongoDB (database for storing data), JWT (security for logins).
  - **Other:** Testing with Pytest, deployment tools, file storage.
- **Why Improve It?** Make it faster, add new features, fix bugs, or enhance security. Start small—fix one thing at a time!

## Getting Started (For Beginners)
1. **Prerequisites:**
   - Install Git (you did this already!).
   - Install Node.js (for frontend): Download from https://nodejs.org.
   - Install Python (for backend): Download from https://python.org.
   - Use VS Code for editing.

2. **Run the Project Locally:**
   - Open the folder in VS Code.
   - **Frontend:** In terminal, `cd frontend`, run `yarn install`, then `yarn start` (views at http://localhost:3000).
   - **Backend:** In terminal, `cd backend`, run `pip install -r requirements.txt`, then `uvicorn server:app --reload` (runs at http://localhost:8000).
   - Test together: Frontend calls backend APIs for data.

3. **Project Structure (Overview):**
   - `frontend/`: React app (src/ for components, public/ for static files).
   - `backend/`: FastAPI server (server.py for APIs, requirements.txt for dependencies).
   - `tests/`: Automated tests.
   - `test_result.md`: Tracks feature status.
   - `.env`: Environment variables (create in backend/ for secrets like database URLs).

## How to Improve the Site (Beginner Tips)
- **Add a New Page:** Create a React component in `frontend/src/` and add routing.
- **Fix Bugs:** Check browser console (F12) or terminal for errors. Run tests in `tests/`.
- **Make It Mobile-Friendly:** Use Tailwind classes like `md:hidden` for responsive design.
- **Add Features:** Use React for UI, FastAPI for backend logic (e.g., new API endpoint).
- **Test Changes:** Reload the page, run `yarn test` or `pytest`, check `test_result.md`.
- **Commit to Git:** `git add .` then `git commit -m "Added new feature"`.

## Deployment
### Backend on Render
1. Push the repository to GitHub.
2. In Render, create a new Web Service and connect your repo.
3. Set the root directory to `backend`.
4. Use this build command:
   - `pip install -r requirements.txt`
5. Use this start command:
   - `uvicorn server:app --host 0.0.0.0 --port $PORT`
6. Add the required environment variables in Render:
   - `MONGO_URL`
   - `DB_NAME`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `EMERGENT_LLM_KEY`
   - `CORS_ORIGINS` (optional, e.g. `https://your-frontend-url`)

### Frontend on Vercel (recommended)
1. Deploy the `frontend` folder as a Vercel project.
2. Set `REACT_APP_BACKEND_URL` to your Render backend URL.
3. Build command: `yarn build`
4. Output directory: `build`

## Contributing
- Fork this repo on GitHub.
- Make changes, test them, and submit a pull request.
- As a beginner, start with small fixes!

## Resources for Beginners
- Learn React: React Docs or FreeCodeCamp.
- Learn FastAPI: FastAPI Tutorial.
- Tools: VS Code extensions like React DevTools.
- Questions? Open an issue on GitHub.

## License
This project is open-source. Feel free to use and improve it!

---
*Last updated: April 17, 2026*
