# MediaWatch

MediaWatch is a full-stack web application that analyzes text for potentially manipulative or harmful messaging. It uses NLP models to detect emotions, toxicity, bias, misinformation signals, and manipulation-trigger phrases.

## Screenshots

The analysis screenshots show a signed-in session.

### Home page

![MediaWatch home page](images/1.png)

### Text analysis

![Text input and analysis summary](images/2.png)

### Scores and visualizations

![Analysis scores, emotion chart, and narrative framing](images/3.png)

### Detailed results

![Detailed analysis results and influential words](images/4.png)

## Features

- Text manipulation score and label
- Emotion analysis
- Toxicity detection
- Bias detection
- Misinformation signal analysis
- Highlighted trigger phrases
- User signup and login
- Analysis history stored in PostgreSQL

## Tech Stack

### Frontend
- React
- Vite
- Axios
- Recharts

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Hugging Face Transformers
- JWT authentication

## Project Structure

```text
mediawatch/
├── backend/
│   ├── database/
│   ├── models/
│   ├── routers/
│   ├── services/
│   └── main.py
├── frontend/
│   └── src/
├── images/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   └── 4.png
└── README.md
```

## Run Locally

### Prerequisites

- Node.js
- Python
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/maya461/mediawatch.git
cd mediawatch
```

### 2. Set up PostgreSQL

Create a PostgreSQL database named `mediawatch`.

Create a `backend/.env` file:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/mediawatch
SECRET_KEY=your-secret-key
```

Do not upload this file to GitHub.

### 3. Start the backend

```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

The backend will be available at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## Notes

The first analysis request may take longer because the Hugging Face NLP models are loaded or downloaded.

## Future Improvements

- Add more reliable fact-checking integrations
- Add sentiment trends in analysis history
- Improve model explainability
- Deploy the frontend and backend
- Add unit and API tests

## Disclaimer

MediaWatch provides automated indicators only. It should not be used as the sole basis for determining whether content is true, harmful, or manipulative.