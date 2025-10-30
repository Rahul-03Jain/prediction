from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import pickle
import os

app = Flask(__name__)
CORS(app)

# Player database
player_database = {
    'india': [
        {'name': 'Virat Kohli', 'batting': 92, 'bowling': 20, 'fielding': 85, 'form': 88, 'experience': 95},
        {'name': 'Rohit Sharma', 'batting': 90, 'bowling': 25, 'fielding': 80, 'form': 85, 'experience': 93},
        {'name': 'Jasprit Bumrah', 'batting': 30, 'bowling': 98, 'fielding': 82, 'form': 95, 'experience': 88},
        {'name': 'Ravindra Jadeja', 'batting': 75, 'bowling': 85, 'fielding': 95, 'form': 82, 'experience': 90},
        {'name': 'KL Rahul', 'batting': 85, 'bowling': 15, 'fielding': 88, 'form': 80, 'experience': 85},
        {'name': 'Mohammed Shami', 'batting': 25, 'bowling': 92, 'fielding': 75, 'form': 88, 'experience': 87},
        {'name': 'Hardik Pandya', 'batting': 82, 'bowling': 78, 'fielding': 85, 'form': 85, 'experience': 82},
        {'name': 'Rishabh Pant', 'batting': 88, 'bowling': 10, 'fielding': 90, 'form': 87, 'experience': 80},
        {'name': 'Kuldeep Yadav', 'batting': 20, 'bowling': 88, 'fielding': 70, 'form': 83, 'experience': 78},
        {'name': 'Shubman Gill', 'batting': 87, 'bowling': 15, 'fielding': 83, 'form': 90, 'experience': 75},
        {'name': 'Mohammed Siraj', 'batting': 22, 'bowling': 87, 'fielding': 78, 'form': 86, 'experience': 76}
    ],
    'australia': [
        {'name': 'Steve Smith', 'batting': 94, 'bowling': 30, 'fielding': 85, 'form': 87, 'experience': 96},
        {'name': 'David Warner', 'batting': 91, 'bowling': 20, 'fielding': 82, 'form': 83, 'experience': 94},
        {'name': 'Pat Cummins', 'batting': 35, 'bowling': 96, 'fielding': 80, 'form': 92, 'experience': 91},
        {'name': 'Mitchell Starc', 'batting': 28, 'bowling': 94, 'fielding': 78, 'form': 89, 'experience': 92},
        {'name': 'Glenn Maxwell', 'batting': 85, 'bowling': 82, 'fielding': 88, 'form': 86, 'experience': 89},
        {'name': 'Travis Head', 'batting': 88, 'bowling': 25, 'fielding': 83, 'form': 91, 'experience': 84},
        {'name': 'Josh Hazlewood', 'batting': 20, 'bowling': 93, 'fielding': 76, 'form': 88, 'experience': 90},
        {'name': 'Alex Carey', 'batting': 78, 'bowling': 10, 'fielding': 92, 'form': 82, 'experience': 81},
        {'name': 'Marnus Labuschagne', 'batting': 90, 'bowling': 35, 'fielding': 84, 'form': 89, 'experience': 83},
        {'name': 'Adam Zampa', 'batting': 18, 'bowling': 89, 'fielding': 72, 'form': 84, 'experience': 86},
        {'name': 'Cameron Green', 'batting': 80, 'bowling': 80, 'fielding': 86, 'form': 85, 'experience': 75}
    ],
    'england': [
        {'name': 'Joe Root', 'batting': 93, 'bowling': 40, 'fielding': 84, 'form': 90, 'experience': 95},
        {'name': 'Ben Stokes', 'batting': 87, 'bowling': 83, 'fielding': 90, 'form': 86, 'experience': 93},
        {'name': 'Jos Buttler', 'batting': 89, 'bowling': 15, 'fielding': 87, 'form': 84, 'experience': 91},
        {'name': 'James Anderson', 'batting': 15, 'bowling': 95, 'fielding': 70, 'form': 85, 'experience': 98},
        {'name': 'Jonny Bairstow', 'batting': 86, 'bowling': 20, 'fielding': 85, 'form': 82, 'experience': 89},
        {'name': 'Mark Wood', 'batting': 22, 'bowling': 91, 'fielding': 75, 'form': 87, 'experience': 85},
        {'name': 'Moeen Ali', 'batting': 80, 'bowling': 84, 'fielding': 82, 'form': 81, 'experience': 88},
        {'name': 'Chris Woakes', 'batting': 65, 'bowling': 88, 'fielding': 83, 'form': 83, 'experience': 90},
        {'name': 'Harry Brook', 'batting': 88, 'bowling': 25, 'fielding': 81, 'form': 92, 'experience': 72},
        {'name': 'Adil Rashid', 'batting': 30, 'bowling': 87, 'fielding': 74, 'form': 80, 'experience': 87},
        {'name': 'Sam Curran', 'batting': 72, 'bowling': 82, 'fielding': 84, 'form': 84, 'experience': 79}
    ],
    'pakistan': [
        {'name': 'Babar Azam', 'batting': 92, 'bowling': 30, 'fielding': 86, 'form': 89, 'experience': 88},
        {'name': 'Shaheen Afridi', 'batting': 25, 'bowling': 94, 'fielding': 79, 'form': 90, 'experience': 82},
        {'name': 'Mohammad Rizwan', 'batting': 87, 'bowling': 15, 'fielding': 91, 'form': 88, 'experience': 85},
        {'name': 'Shadab Khan', 'batting': 70, 'bowling': 85, 'fielding': 87, 'form': 83, 'experience': 81},
        {'name': 'Fakhar Zaman', 'batting': 84, 'bowling': 20, 'fielding': 80, 'form': 81, 'experience': 84},
        {'name': 'Haris Rauf', 'batting': 18, 'bowling': 90, 'fielding': 73, 'form': 86, 'experience': 78},
        {'name': 'Naseem Shah', 'batting': 20, 'bowling': 88, 'fielding': 75, 'form': 87, 'experience': 76},
        {'name': 'Iftikhar Ahmed', 'batting': 76, 'bowling': 72, 'fielding': 78, 'form': 79, 'experience': 80},
        {'name': 'Mohammad Nawaz', 'batting': 65, 'bowling': 81, 'fielding': 80, 'form': 77, 'experience': 82},
        {'name': 'Imam-ul-Haq', 'batting': 83, 'bowling': 15, 'fielding': 77, 'form': 80, 'experience': 81},
        {'name': 'Hasan Ali', 'batting': 22, 'bowling': 84, 'fielding': 76, 'form': 78, 'experience': 83}
    ],
    'newzealand': [
        {'name': 'Kane Williamson', 'batting': 93, 'bowling': 35, 'fielding': 88, 'form': 88, 'experience': 94},
        {'name': 'Trent Boult', 'batting': 20, 'bowling': 93, 'fielding': 77, 'form': 86, 'experience': 91},
        {'name': 'Tim Southee', 'batting': 30, 'bowling': 90, 'fielding': 76, 'form': 84, 'experience': 93},
        {'name': 'Devon Conway', 'batting': 86, 'bowling': 15, 'fielding': 84, 'form': 87, 'experience': 79},
        {'name': 'Daryl Mitchell', 'batting': 84, 'bowling': 70, 'fielding': 85, 'form': 89, 'experience': 82},
        {'name': 'Tom Latham', 'batting': 85, 'bowling': 20, 'fielding': 89, 'form': 83, 'experience': 88},
        {'name': 'Mitchell Santner', 'batting': 68, 'bowling': 83, 'fielding': 86, 'form': 81, 'experience': 85},
        {'name': 'Matt Henry', 'batting': 25, 'bowling': 87, 'fielding': 74, 'form': 85, 'experience': 84},
        {'name': 'Glenn Phillips', 'batting': 82, 'bowling': 65, 'fielding': 87, 'form': 86, 'experience': 77},
        {'name': 'Lockie Ferguson', 'batting': 18, 'bowling': 91, 'fielding': 78, 'form': 88, 'experience': 80},
        {'name': 'Rachin Ravindra', 'batting': 80, 'bowling': 75, 'fielding': 82, 'form': 88, 'experience': 71}
    ],
    'southafrica': [
        {'name': 'Quinton de Kock', 'batting': 89, 'bowling': 15, 'fielding': 90, 'form': 86, 'experience': 91},
        {'name': 'Kagiso Rabada', 'batting': 22, 'bowling': 95, 'fielding': 79, 'form': 90, 'experience': 88},
        {'name': 'Aiden Markram', 'batting': 86, 'bowling': 72, 'fielding': 83, 'form': 85, 'experience': 83},
        {'name': 'Temba Bavuma', 'batting': 81, 'bowling': 25, 'fielding': 86, 'form': 82, 'experience': 86},
        {'name': 'David Miller', 'batting': 85, 'bowling': 20, 'fielding': 84, 'form': 87, 'experience': 90},
        {'name': 'Anrich Nortje', 'batting': 18, 'bowling': 92, 'fielding': 75, 'form': 88, 'experience': 79},
        {'name': 'Keshav Maharaj', 'batting': 45, 'bowling': 86, 'fielding': 78, 'form': 81, 'experience': 84},
        {'name': 'Marco Jansen', 'batting': 55, 'bowling': 84, 'fielding': 81, 'form': 84, 'experience': 74},
        {'name': 'Heinrich Klaasen', 'batting': 87, 'bowling': 15, 'fielding': 85, 'form': 90, 'experience': 80},
        {'name': 'Lungi Ngidi', 'batting': 20, 'bowling': 88, 'fielding': 73, 'form': 83, 'experience': 82},
        {'name': 'Rassie van der Dussen', 'batting': 84, 'bowling': 30, 'fielding': 82, 'form': 81, 'experience': 81}
    ]
}

# Initialize and train ML model
def train_model():
    """Train a Random Forest model with synthetic data"""
    # Generate synthetic training data
    X_train = []
    y_train = []
    
    # Create training samples
    for _ in range(500):
        team1_stats = np.random.randint(60, 95, 5)
        team2_stats = np.random.randint(60, 95, 5)
        venue = np.random.choice([1, 0, -1])  # home, neutral, away
        match_type = np.random.choice([0, 1])  # odi, test
        
        features = np.concatenate([team1_stats, team2_stats, [venue, match_type]])
        X_train.append(features)
        
        # Winner based on team strength
        team1_strength = np.mean(team1_stats) + venue * 2
        team2_strength = np.mean(team2_stats)
        winner = 1 if team1_strength > team2_strength else 0
        y_train.append(winner)
    
    X_train = np.array(X_train)
    y_train = np.array(y_train)
    
    # Train model
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X_train)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_scaled, y_train)
    
    return model, scaler

# Train model on startup
model, scaler = train_model()

def calculate_team_strength(players):
    """Calculate average team statistics"""
    batting = np.mean([p['batting'] for p in players])
    bowling = np.mean([p['bowling'] for p in players])
    fielding = np.mean([p['fielding'] for p in players])
    form = np.mean([p['form'] for p in players])
    experience = np.mean([p['experience'] for p in players])
    return [batting, bowling, fielding, form, experience]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/teams', methods=['GET'])
def get_teams():
    """Return all team names"""
    return jsonify({'teams': list(player_database.keys())})

@app.route('/api/players/<team>', methods=['GET'])
def get_players(team):
    """Return players for a specific team"""
    if team in player_database:
        return jsonify({'players': player_database[team]})
    return jsonify({'error': 'Team not found'}), 404

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict match outcome using ML model"""
    data = request.json
    
    team1 = data.get('team1')
    team2 = data.get('team2')
    team1_players = data.get('team1_players', [])
    team2_players = data.get('team2_players', [])
    venue = data.get('venue', 'neutral')
    match_type = data.get('match_type', 'odi')
    
    # Validate
    if len(team1_players) != 11 or len(team2_players) != 11:
        return jsonify({'error': 'Each team must have 11 players'}), 400
    
    # Calculate team strengths
    team1_stats = calculate_team_strength(team1_players)
    team2_stats = calculate_team_strength(team2_players)
    
    # Encode categorical variables
    venue_encoding = {'home': 1, 'neutral': 0, 'away': -1}
    match_type_encoding = {'odi': 0, 'test': 1, 't20': 0}
    
    venue_val = venue_encoding.get(venue, 0)
    match_type_val = match_type_encoding.get(match_type, 0)
    
    # Prepare features
    features = np.array([team1_stats + team2_stats + [venue_val, match_type_val]])
    features_scaled = scaler.transform(features)
    
    # Predict
    prediction = model.predict(features_scaled)[0]
    probabilities = model.predict_proba(features_scaled)[0]
    
    # Calculate team strengths for display
    team1_strength = np.mean(team1_stats) + (venue_val * 2 if venue_val > 0 else 0)
    team2_strength = np.mean(team2_stats) + (venue_val * -2 if venue_val < 0 else 0)
    
    result = {
        'prediction': 'team1' if prediction == 1 else 'team2',
        'team1_win_probability': round(probabilities[1] * 100, 1),
        'team2_win_probability': round(probabilities[0] * 100, 1),
        'team1_strength': round(team1_strength, 2),
        'team2_strength': round(team2_strength, 2),
        'confidence': round(abs(probabilities[1] - probabilities[0]) * 100, 1),
        'model': 'Random Forest Classifier',
        'team1_stats': {
            'batting': round(team1_stats[0], 1),
            'bowling': round(team1_stats[1], 1),
            'fielding': round(team1_stats[2], 1),
            'form': round(team1_stats[3], 1),
            'experience': round(team1_stats[4], 1)
        },
        'team2_stats': {
            'batting': round(team2_stats[0], 1),
            'bowling': round(team2_stats[1], 1),
            'fielding': round(team2_stats[2], 1),
            'form': round(team2_stats[3], 1),
            'experience': round(team2_stats[4], 1)
        }
    }
    
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)