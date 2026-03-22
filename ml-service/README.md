# ML Service for Scheme Recommendation

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the service:
```bash
python app.py
```

The ML service will run on http://127.0.0.1:5000

## API Endpoints

- GET /health - Health check
- POST /predict - Get scheme recommendations
- POST /train - Retrain the model
