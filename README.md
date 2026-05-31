# Calendar Web Application

A simple full-stack calendar web application that allows users to find the day of the week for any given date. Built with a Flask backend and a vanilla JavaScript frontend.

## Features
- Input a date (day, month, year) and get the corresponding day of the week
- Fast and accurate calculation
- Responsive and user-friendly interface
- Deployed backend (Python Flask) and frontend (static HTML/CSS/JS)

## Project Structure
```
backend/
  app.py            # Flask backend API
  requirements.txt  # Backend dependencies
frontend/
  index.html        # Main HTML file
  script.js         # Frontend logic
  style.css         # Styling
```

## Backend
- Built with Flask
- Endpoint: `/api/dayofweek` (POST)
- Expects JSON: `{ "date": "1", "month": "January", "year": "2024" }`
- Returns: `{ "day": "Monday" }`

## Frontend
- Simple HTML form to input date
- Calls backend API and displays the result

## How to Run Locally
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd Calender
   ```
2. Set up the backend:
   ```sh
   cd backend
   pip install -r requirements.txt
   python app.py
   ```
3. Open `frontend/index.html` in your browser.

## Deployment
- Backend: Deployed on Railway (or Render/Heroku)
- Frontend: Deploy on Vercel, Netlify, GitHub Pages, or any static hosting

## Example API Request
```
POST /api/dayofweek
Content-Type: application/json
{
  "date": "31",
  "month": "May",
  "year": "2026"
}
```

## License
MIT
