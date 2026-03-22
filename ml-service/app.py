from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

app = Flask(__name__)
CORS(app)

# Simple ML model for scheme recommendation
class SchemeRecommender:
    def __init__(self):
        self.model = None
        self.is_trained = False
        
    def train_model(self):
        """Train a simple model with synthetic data"""
        # Generate synthetic training data
        np.random.seed(42)
        n_samples = 1000
        
        # Features: age_normalized, income_normalized, eligibility_score, category_encoded
        X = np.random.rand(n_samples, 4)
        
        # Target: probability of scheme being beneficial (based on eligibility score)
        y = (X[:, 2] > 0.5).astype(int)
        
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X, y)
        self.is_trained = True
        
    def predict_probability(self, user_profile, schemes):
        """Predict recommendation probability for each scheme"""
        if not self.is_trained:
            self.train_model()
        
        predictions = []
        
        for scheme in schemes:
            # Normalize features
            age_norm = user_profile['age'] / 100.0
            income_norm = min(user_profile['income'] / 1000000.0, 1.0)
            eligibility_score = scheme['eligibility_score']
            
            # Encode category (simple encoding)
            category_map = {'General': 0.25, 'OBC': 0.5, 'SC': 0.75, 'ST': 1.0}
            category_encoded = category_map.get(user_profile['category'], 0.25)
            
            # Create feature vector
            features = np.array([[age_norm, income_norm, eligibility_score, category_encoded]])
            
            # Get probability
            prob = self.model.predict_proba(features)[0][1]
            
            # Adjust probability based on eligibility score
            adjusted_prob = 0.3 * prob + 0.7 * eligibility_score
            
            predictions.append({
                'scheme_id': scheme['scheme_id'],
                'probability': float(adjusted_prob)
            })
        
        return predictions

# Initialize recommender
recommender = SchemeRecommender()

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'ok',
        'service': 'ml-service',
        'port': 5000,
        'model_trained': recommender.is_trained
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        if not data or 'user_profile' not in data or 'schemes' not in data:
            return jsonify({'error': 'Invalid request format'}), 400
        
        user_profile = data['user_profile']
        schemes = data['schemes']
        
        # Validate user profile
        required_fields = ['age', 'income', 'category']
        for field in required_fields:
            if field not in user_profile:
                return jsonify({'error': f'Missing field: {field}'}), 400
        
        # Get predictions
        predictions = recommender.predict_probability(user_profile, schemes)
        
        return jsonify({
            'success': True,
            'predictions': predictions,
            'total_schemes': len(predictions)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/train', methods=['POST'])
def train():
    """Endpoint to retrain the model"""
    try:
        recommender.train_model()
        return jsonify({
            'success': True,
            'message': 'Model trained successfully'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Train model on startup
    print('🤖 Training ML model...')
    recommender.train_model()
    print('✅ Model trained successfully')
    
    # Run Flask app on port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
