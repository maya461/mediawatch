mediawatch/
├── backend/
│   ├── main.py                  # FastAPI entry point
│   ├── requirements.txt
│   ├── .env.example
│   ├── routers/
│   │   ├── analyze.py           # /analyze endpoint
│   │   └── auth.py              # /auth endpoints
│   ├── services/
│   │   ├── emotion_service.py   # Emotion detection
│   │   ├── toxicity_service.py  # Toxicity detection
│   │   ├── bias_service.py      # Bias/sentiment
│   │   ├── manipulation_service.py  # SHAP + RoBERTa
│   │   ├── misinfo_service.py   # Zero-shot classification
│   │   └── explainer.py        # SHAP explainability
│   ├── models/
│   │   └── schemas.py           # Pydantic request/response models
│   └── database/
│       ├── db.py                # DB connection
│       └── crud.py              # DB operations
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── InputPanel.jsx       # Text input area
│   │   │   ├── ScoreCard.jsx        # Score display
│   │   │   ├── HighlightedText.jsx  # Color-coded trigger words
│   │   │   ├── EmotionChart.jsx     # Recharts bar
│   │   │   ├── BiasIndicator.jsx    # Left/Right/Neutral
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Analyze.jsx
│   │   │   └── History.jsx
│   │   └── api/
│   │       └── client.js            # Axios calls
│   ├── package.json
│   └── vite.config.js
│
└── docker-compose.yml (optional)