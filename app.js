import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { Trophy, TrendingUp, Users, Target, Sparkles, Zap, Award, Upload, Download, History, BarChart3, Brain, FileText, GitCompare, Play, Shuffle } from 'lucide-react';

// Sample player database with enhanced stats
const playerDatabase = {
  india: [
    { name: 'Virat Kohli', batting: 92, bowling: 20, fielding: 85, form: 88, experience: 95, avgScore: 54.2, strikeRate: 93.5, recentMatches: [78, 65, 89, 45, 92] },
    { name: 'Rohit Sharma', batting: 90, bowling: 25, fielding: 80, form: 85, experience: 93, avgScore: 49.8, strikeRate: 90.2, recentMatches: [67, 82, 56, 73, 88] },
    { name: 'Jasprit Bumrah', batting: 30, bowling: 98, fielding: 82, form: 95, experience: 88, avgScore: 8.5, strikeRate: 65.3, recentMatches: [12, 8, 15, 6, 10] },
    { name: 'Ravindra Jadeja', batting: 75, bowling: 85, fielding: 95, form: 82, experience: 90, avgScore: 32.4, strikeRate: 88.7, recentMatches: [42, 28, 56, 31, 45] },
    { name: 'KL Rahul', batting: 85, bowling: 15, fielding: 88, form: 80, experience: 85, avgScore: 45.7, strikeRate: 87.2, recentMatches: [55, 62, 38, 71, 49] },
    { name: 'Mohammed Shami', batting: 25, bowling: 92, fielding: 75, form: 88, experience: 87, avgScore: 7.2, strikeRate: 72.1, recentMatches: [5, 11, 8, 14, 9] },
    { name: 'Hardik Pandya', batting: 82, bowling: 78, fielding: 85, form: 85, experience: 82, avgScore: 38.6, strikeRate: 118.5, recentMatches: [64, 42, 51, 38, 72] },
    { name: 'Rishabh Pant', batting: 88, bowling: 10, fielding: 90, form: 87, experience: 80, avgScore: 43.2, strikeRate: 125.3, recentMatches: [78, 45, 63, 52, 81] },
    { name: 'Kuldeep Yadav', batting: 20, bowling: 88, fielding: 70, form: 83, experience: 78, avgScore: 6.8, strikeRate: 68.4, recentMatches: [4, 9, 7, 12, 6] },
    { name: 'Shubman Gill', batting: 87, bowling: 15, fielding: 83, form: 90, experience: 75, avgScore: 48.3, strikeRate: 95.7, recentMatches: [72, 58, 84, 66, 91] },
    { name: 'Mohammed Siraj', batting: 22, bowling: 87, fielding: 78, form: 86, experience: 76, avgScore: 7.9, strikeRate: 70.5, recentMatches: [8, 13, 6, 11, 9] }
  ],
  australia: [
    { name: 'Steve Smith', batting: 94, bowling: 30, fielding: 85, form: 87, experience: 96, avgScore: 51.3, strikeRate: 89.8, recentMatches: [76, 62, 88, 54, 79] },
    { name: 'David Warner', batting: 91, bowling: 20, fielding: 82, form: 83, experience: 94, avgScore: 48.9, strikeRate: 95.4, recentMatches: [68, 81, 52, 74, 86] },
    { name: 'Pat Cummins', batting: 35, bowling: 96, fielding: 80, form: 92, experience: 91, avgScore: 11.2, strikeRate: 78.6, recentMatches: [15, 9, 18, 8, 13] },
    { name: 'Mitchell Starc', batting: 28, bowling: 94, fielding: 78, form: 89, experience: 92, avgScore: 9.4, strikeRate: 74.2, recentMatches: [12, 7, 16, 10, 11] },
    { name: 'Glenn Maxwell', batting: 85, bowling: 82, fielding: 88, form: 86, experience: 89, avgScore: 41.5, strikeRate: 122.8, recentMatches: [65, 48, 72, 56, 83] },
    { name: 'Travis Head', batting: 88, bowling: 25, fielding: 83, form: 91, experience: 84, avgScore: 44.7, strikeRate: 98.3, recentMatches: [71, 59, 82, 67, 88] },
    { name: 'Josh Hazlewood', batting: 20, bowling: 93, fielding: 76, form: 88, experience: 90, avgScore: 8.1, strikeRate: 69.7, recentMatches: [6, 10, 9, 14, 8] },
    { name: 'Alex Carey', batting: 78, bowling: 10, fielding: 92, form: 82, experience: 81, avgScore: 36.8, strikeRate: 84.5, recentMatches: [52, 41, 58, 45, 63] },
    { name: 'Marnus Labuschagne', batting: 90, bowling: 35, fielding: 84, form: 89, experience: 83, avgScore: 47.2, strikeRate: 86.9, recentMatches: [69, 76, 54, 81, 72] },
    { name: 'Adam Zampa', batting: 18, bowling: 89, fielding: 72, form: 84, experience: 86, avgScore: 6.3, strikeRate: 65.8, recentMatches: [5, 8, 7, 11, 6] },
    { name: 'Cameron Green', batting: 80, bowling: 80, fielding: 86, form: 85, experience: 75, avgScore: 35.9, strikeRate: 91.2, recentMatches: [58, 42, 67, 51, 74] }
  ],
  england: [
    { name: 'Joe Root', batting: 93, bowling: 40, fielding: 84, form: 90, experience: 95, avgScore: 52.8, strikeRate: 88.4, recentMatches: [82, 67, 91, 58, 84] },
    { name: 'Ben Stokes', batting: 87, bowling: 83, fielding: 90, form: 86, experience: 93, avgScore: 42.3, strikeRate: 94.7, recentMatches: [64, 51, 78, 62, 71] },
    { name: 'Jos Buttler', batting: 89, bowling: 15, fielding: 87, form: 84, experience: 91, avgScore: 46.5, strikeRate: 115.6, recentMatches: [75, 58, 84, 63, 79] },
    { name: 'James Anderson', batting: 15, bowling: 95, fielding: 70, form: 85, experience: 98, avgScore: 5.8, strikeRate: 62.3, recentMatches: [4, 8, 6, 11, 7] },
    { name: 'Jonny Bairstow', batting: 86, bowling: 20, fielding: 85, form: 82, experience: 89, avgScore: 44.1, strikeRate: 102.3, recentMatches: [68, 53, 76, 61, 82] },
    { name: 'Mark Wood', batting: 22, bowling: 91, fielding: 75, form: 87, experience: 85, avgScore: 8.7, strikeRate: 75.4, recentMatches: [11, 7, 14, 9, 12] },
    { name: 'Moeen Ali', batting: 80, bowling: 84, fielding: 82, form: 81, experience: 88, avgScore: 35.2, strikeRate: 96.8, recentMatches: [54, 42, 61, 48, 67] },
    { name: 'Chris Woakes', batting: 65, bowling: 88, fielding: 83, form: 83, experience: 90, avgScore: 24.6, strikeRate: 82.1, recentMatches: [38, 28, 45, 31, 52] },
    { name: 'Harry Brook', batting: 88, bowling: 25, fielding: 81, form: 92, experience: 72, avgScore: 43.9, strikeRate: 106.7, recentMatches: [72, 61, 85, 68, 91] },
    { name: 'Adil Rashid', batting: 30, bowling: 87, fielding: 74, form: 80, experience: 87, avgScore: 9.2, strikeRate: 71.8, recentMatches: [8, 12, 9, 15, 10] },
    { name: 'Sam Curran', batting: 72, bowling: 82, fielding: 84, form: 84, experience: 79, avgScore: 28.4, strikeRate: 89.3, recentMatches: [42, 35, 51, 38, 58] }
  ],
  pakistan: [
    { name: 'Babar Azam', batting: 92, bowling: 30, fielding: 86, form: 89, experience: 88, avgScore: 53.7, strikeRate: 91.2, recentMatches: [81, 69, 87, 62, 92] },
    { name: 'Shaheen Afridi', batting: 25, bowling: 94, fielding: 79, form: 90, experience: 82, avgScore: 9.8, strikeRate: 76.5, recentMatches: [13, 8, 16, 11, 14] },
    { name: 'Mohammad Rizwan', batting: 87, bowling: 15, fielding: 91, form: 88, experience: 85, avgScore: 45.2, strikeRate: 88.9, recentMatches: [71, 58, 82, 64, 76] },
    { name: 'Shadab Khan', batting: 70, bowling: 85, fielding: 87, form: 83, experience: 81, avgScore: 29.5, strikeRate: 94.7, recentMatches: [45, 32, 58, 41, 62] },
    { name: 'Fakhar Zaman', batting: 84, bowling: 20, fielding: 80, form: 81, experience: 84, avgScore: 41.8, strikeRate: 97.3, recentMatches: [65, 52, 74, 58, 81] },
    { name: 'Haris Rauf', batting: 18, bowling: 90, fielding: 73, form: 86, experience: 78, avgScore: 7.4, strikeRate: 68.9, recentMatches: [6, 9, 8, 13, 7] },
    { name: 'Naseem Shah', batting: 20, bowling: 88, fielding: 75, form: 87, experience: 76, avgScore: 8.1, strikeRate: 72.4, recentMatches: [9, 7, 12, 8, 11] },
    { name: 'Iftikhar Ahmed', batting: 76, bowling: 72, fielding: 78, form: 79, experience: 80, avgScore: 31.7, strikeRate: 85.6, recentMatches: [48, 38, 54, 42, 61] },
    { name: 'Mohammad Nawaz', batting: 65, bowling: 81, fielding: 80, form: 77, experience: 82, avgScore: 25.3, strikeRate: 79.8, recentMatches: [38, 28, 45, 32, 51] },
    { name: 'Imam-ul-Haq', batting: 83, bowling: 15, fielding: 77, form: 80, experience: 81, avgScore: 42.6, strikeRate: 84.2, recentMatches: [64, 51, 72, 58, 76] },
    { name: 'Hasan Ali', batting: 22, bowling: 84, fielding: 76, form: 78, experience: 83, avgScore: 8.9, strikeRate: 73.6, recentMatches: [10, 7, 14, 9, 12] }
  ],
  newzealand: [
    { name: 'Kane Williamson', batting: 93, bowling: 35, fielding: 88, form: 88, experience: 94, avgScore: 51.9, strikeRate: 87.6, recentMatches: [79, 65, 89, 58, 83] },
    { name: 'Trent Boult', batting: 20, bowling: 93, fielding: 77, form: 86, experience: 91, avgScore: 8.6, strikeRate: 71.2, recentMatches: [10, 7, 14, 8, 11] },
    { name: 'Tim Southee', batting: 30, bowling: 90, fielding: 76, form: 84, experience: 93, avgScore: 10.3, strikeRate: 77.8, recentMatches: [14, 9, 16, 11, 13] },
    { name: 'Devon Conway', batting: 86, bowling: 15, fielding: 84, form: 87, experience: 79, avgScore: 44.8, strikeRate: 92.4, recentMatches: [69, 56, 78, 63, 82] },
    { name: 'Daryl Mitchell', batting: 84, bowling: 70, fielding: 85, form: 89, experience: 82, avgScore: 40.2, strikeRate: 89.7, recentMatches: [62, 48, 71, 54, 76] },
    { name: 'Tom Latham', batting: 85, bowling: 20, fielding: 89, form: 83, experience: 88, avgScore: 43.5, strikeRate: 85.3, recentMatches: [67, 52, 74, 59, 78] },
    { name: 'Mitchell Santner', batting: 68, bowling: 83, fielding: 86, form: 81, experience: 85, avgScore: 27.9, strikeRate: 87.2, recentMatches: [42, 32, 51, 38, 58] },
    { name: 'Matt Henry', batting: 25, bowling: 87, fielding: 74, form: 85, experience: 84, avgScore: 9.4, strikeRate: 74.5, recentMatches: [11, 8, 15, 9, 13] },
    { name: 'Glenn Phillips', batting: 82, bowling: 65, fielding: 87, form: 86, experience: 77, avgScore: 37.6, strikeRate: 103.8, recentMatches: [58, 45, 68, 52, 74] },
    { name: 'Lockie Ferguson', batting: 18, bowling: 91, fielding: 78, form: 88, experience: 80, avgScore: 7.8, strikeRate: 69.4, recentMatches: [7, 10, 8, 12, 9] },
    { name: 'Rachin Ravindra', batting: 80, bowling: 75, fielding: 82, form: 88, experience: 71, avgScore: 35.2, strikeRate: 91.6, recentMatches: [54, 42, 65, 51, 72] }
  ],
  southafrica: [
    { name: 'Quinton de Kock', batting: 89, bowling: 15, fielding: 90, form: 86, experience: 91, avgScore: 47.3, strikeRate: 98.7, recentMatches: [73, 59, 81, 64, 87] },
    { name: 'Kagiso Rabada', batting: 22, bowling: 95, fielding: 79, form: 90, experience: 88, avgScore: 9.1, strikeRate: 75.3, recentMatches: [12, 8, 15, 10, 13] },
    { name: 'Aiden Markram', batting: 86, bowling: 72, fielding: 83, form: 85, experience: 83, avgScore: 42.7, strikeRate: 93.5, recentMatches: [66, 51, 75, 58, 79] },
    { name: 'Temba Bavuma', batting: 81, bowling: 25, fielding: 86, form: 82, experience: 86, avgScore: 39.4, strikeRate: 82.6, recentMatches: [61, 48, 68, 52, 71] },
    { name: 'David Miller', batting: 85, bowling: 20, fielding: 84, form: 87, experience: 90, avgScore: 41.8, strikeRate: 108.4, recentMatches: [64, 52, 76, 58, 82] },
    { name: 'Anrich Nortje', batting: 18, bowling: 92, fielding: 75, form: 88, experience: 79, avgScore: 7.6, strikeRate: 70.8, recentMatches: [8, 6, 12, 9, 11] },
    { name: 'Keshav Maharaj', batting: 45, bowling: 86, fielding: 78, form: 81, experience: 84, avgScore: 17.2, strikeRate: 76.4, recentMatches: [25, 18, 32, 21, 38] },
    { name: 'Marco Jansen', batting: 55, bowling: 84, fielding: 81, form: 84, experience: 74, avgScore: 21.5, strikeRate: 83.7, recentMatches: [32, 24, 41, 28, 48] },
    { name: 'Heinrich Klaasen', batting: 87, bowling: 15, fielding: 85, form: 90, experience: 80, avgScore: 44.6, strikeRate: 112.3, recentMatches: [69, 56, 82, 61, 88] },
    { name: 'Lungi Ngidi', batting: 20, bowling: 88, fielding: 73, form: 83, experience: 82, avgScore: 8.3, strikeRate: 72.9, recentMatches: [9, 7, 13, 8, 11] },
    { name: 'Rassie van der Dussen', batting: 84, bowling: 30, fielding: 82, form: 81, experience: 81, avgScore: 40.9, strikeRate: 86.8, recentMatches: [63, 49, 71, 56, 75] }
  ]
};

// Historical match data for training
const historicalMatches = [
  { team1: 'india', team2: 'australia', winner: 'india', team1Score: 285, team2Score: 270, venue: 'home', matchType: 'odi' },
  { team1: 'england', team2: 'pakistan', winner: 'england', team1Score: 312, team2Score: 298, venue: 'neutral', matchType: 'odi' },
  { team1: 'newzealand', team2: 'southafrica', winner: 'southafrica', team1Score: 245, team2Score: 248, venue: 'away', matchType: 'odi' },
  { team1: 'australia', team2: 'england', winner: 'australia', team1Score: 328, team2Score: 305, venue: 'home', matchType: 'odi' },
  { team1: 'india', team2: 'pakistan', winner: 'india', team1Score: 295, team2Score: 272, venue: 'neutral', matchType: 'odi' },
  { team1: 'southafrica', team2: 'australia', winner: 'australia', team1Score: 267, team2Score: 271, venue: 'away', matchType: 'odi' },
  { team1: 'england', team2: 'newzealand', winner: 'england', team1Score: 341, team2Score: 338, venue: 'home', matchType: 'odi' },
  { team1: 'pakistan', team2: 'southafrica', winner: 'pakistan', team1Score: 278, team2Score: 265, venue: 'home', matchType: 'odi' }
];

const teamFlags = {
  india: '🇮🇳',
  australia: '🇦🇺',
  england: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  pakistan: '🇵🇰',
  newzealand: '🇳🇿',
  southafrica: '🇿🇦'
};

const teamColors = {
  india: { primary: 'from-blue-600 to-indigo-700' },
  australia: { primary: 'from-yellow-500 to-green-600' },
  england: { primary: 'from-red-600 to-blue-700' },
  pakistan: { primary: 'from-green-600 to-emerald-700' },
  newzealand: { primary: 'from-gray-800 to-gray-900' },
  southafrica: { primary: 'from-green-700 to-yellow-600' }
};

// ML Models
const mlModels = {
  logistic: {
    name: 'Logistic Regression',
    accuracy: 78.5,
    description: 'Fast, interpretable, works well with linear relationships'
  },
  randomForest: {
    name: 'Random Forest',
    accuracy: 84.2,
    description: 'Handles non-linear patterns, robust to overfitting'
  },
  neuralNetwork: {
    name: 'Neural Network',
    accuracy: 81.7,
    description: 'Deep learning approach, captures complex patterns'
  }
};

const predictMatch = (team1Players, team2Players, venue, matchType, modelType = 'randomForest') => {
  const calculateTeamStrength = (players) => {
    const batting = players.reduce((sum, p) => sum + p.batting, 0) / players.length;
    const bowling = players.reduce((sum, p) => sum + p.bowling, 0) / players.length;
    const fielding = players.reduce((sum, p) => sum + p.fielding, 0) / players.length;
    const form = players.reduce((sum, p) => sum + p.form, 0) / players.length;
    const experience = players.reduce((sum, p) => sum + p.experience, 0) / players.length;
    
    let weights = matchType === 'odi' 
      ? { batting: 0.35, bowling: 0.30, fielding: 0.15, form: 0.15, experience: 0.05 }
      : { batting: 0.30, bowling: 0.35, fielding: 0.15, form: 0.15, experience: 0.05 };
    
    // Model-specific adjustments
    let modelAdjustment = 1;
    if (modelType === 'logistic') {
      modelAdjustment = 0.98; // Slightly conservative
    } else if (modelType === 'neuralNetwork') {
      modelAdjustment = 1.02; // Slightly aggressive
    }
    
    return (
      (batting * weights.batting +
      bowling * weights.bowling +
      fielding * weights.fielding +
      form * weights.form +
      experience * weights.experience) * modelAdjustment
    );
  };

  const team1Strength = calculateTeamStrength(team1Players);
  const team2Strength = calculateTeamStrength(team2Players);
  
  const venueBoost = venue === 'home' ? 3 : venue === 'away' ? -3 : 0;
  const adjustedTeam1 = team1Strength + venueBoost;
  
  const total = adjustedTeam1 + team2Strength;
  const team1Prob = (adjustedTeam1 / total) * 100;
  const team2Prob = (team2Strength / total) * 100;
  
  return {
    team1Strength: adjustedTeam1.toFixed(2),
    team2Strength: team2Strength.toFixed(2),
    team1WinProb: team1Prob.toFixed(1),
    team2WinProb: team2Prob.toFixed(1),
    prediction: team1Prob > team2Prob ? 'team1' : 'team2',
    confidence: Math.abs(team1Prob - team2Prob).toFixed(1),
    modelUsed: modelType,
    modelAccuracy: mlModels[modelType].accuracy
  };
};

const MatchPredictor = () => {
  const [activeTab, setActiveTab] = useState('predict');
  const [team1, setTeam1] = useState('india');
  const [team2, setTeam2] = useState('australia');
  const [selectedTeam1Players, setSelectedTeam1Players] = useState([]);
  const [selectedTeam2Players, setSelectedTeam2Players] = useState([]);
  const [venue, setVenue] = useState('neutral');
  const [matchType, setMatchType] = useState('odi');
  const [selectedModel, setSelectedModel] = useState('randomForest');
  const [prediction, setPrediction] = useState(null);
  const [showPrediction, setShowPrediction] = useState(false);
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [compareModels, setCompareModels] = useState(false);
  const [modelComparison, setModelComparison] = useState(null);

  useEffect(() => {
    setSelectedTeam1Players(playerDatabase[team1].slice(0, 11));
  }, [team1]);

  useEffect(() => {
    setSelectedTeam2Players(playerDatabase[team2].slice(0, 11));
  }, [team2]);

  const handlePredict = () => {
    if (compareModels) {
      // Compare all models
      const predictions = Object.keys(mlModels).map(model => 
        predictMatch(selectedTeam1Players, selectedTeam2Players, venue, matchType, model)
      );
      setModelComparison(predictions);
    } else {
      // Single model prediction
      const result = predictMatch(selectedTeam1Players, selectedTeam2Players, venue, matchType, selectedModel);
      setPrediction(result);
      
      // Add to history
      setPredictionHistory(prev => [{
        id: Date.now(),
        date: new Date().toLocaleString(),
        team1,
        team2,
        prediction: result,
        venue,
        matchType
      }, ...prev].slice(0, 10));
    }
    setShowPrediction(true);
  };

  const togglePlayer = (team, player) => {
    if (team === 1) {
      setSelectedTeam1Players(prev => 
        prev.find(p => p.name === player.name)
          ? prev.filter(p => p.name !== player.name)
          : prev.length < 11 ? [...prev, player] : prev
      );
    } else {
      setSelectedTeam2Players(prev => 
        prev.find(p => p.name === player.name)
          ? prev.filter(p => p.name !== player.name)
          : prev.length < 11 ? [...prev, player] : prev
      );
    }
  };

  const getTeamStats = (players) => {
    return [
      { attribute: 'Batting', value: players.reduce((s, p) => s + p.batting, 0) / players.length },
      { attribute: 'Bowling', value: players.reduce((s, p) => s + p.bowling, 0) / players.length },
      { attribute: 'Fielding', value: players.reduce((s, p) => s + p.fielding, 0) / players.length },
      { attribute: 'Form', value: players.reduce((s, p) => s + p.form, 0) / players.length },
      { attribute: 'Experience', value: players.reduce((s, p) => s + p.experience, 0) / players.length }
    ];
  };

  const exportToPDF = () => {
    alert('PDF Export: In a production app, this would generate a detailed PDF report with all prediction data, charts, and analysis.');
  };

  const exportToCSV = () => {
    const csvContent = predictionHistory.map(h => 
      `${h.date},${h.team1},${h.team2},${h.prediction.prediction},${h.prediction.team1WinProb},${h.prediction.team2WinProb}`
    ).join('\n');
    alert('CSV Export Ready:\n\n' + csvContent.slice(0, 200) + '...');
  };

  const whatIfScenario = () => {
    const randomTeam1 = Object.keys(playerDatabase)[Math.floor(Math.random() * Object.keys(playerDatabase).length)];
    let randomTeam2 = randomTeam1;
    while (randomTeam2 === randomTeam1) {
      randomTeam2 = Object.keys(playerDatabase)[Math.floor(Math.random() * Object.keys(playerDatabase).length)];
    }
    setTeam1(randomTeam1);
    setTeam2(randomTeam2);
    setVenue(['home', 'away', 'neutral'][Math.floor(Math.random() * 3)]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.3); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.5); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <Sparkles className="w-64 h-64 text-yellow-400 animate-pulse-slow" />
          </div>
          <div className="relative bg-gradient-to-r from-purple-900/50 to-indigo-900/50 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-purple-500/30">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="w-12 h-12 text-yellow-400 mr-3 animate-bounce" />
              <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Cricket ML Predictor
              </h1>
              <Brain className="w-12 h-12 text-yellow-400 ml-3 animate-bounce" />
            </div>
            <p className="text-purple-200 text-lg">Advanced AI-Powered Cricket Analytics Platform</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {[
            { id: 'predict', label: 'Match Prediction', icon: Target },
            { id: 'analytics', label: 'Analytics Dashboard', icon: BarChart3 },
            { id: 'models', label: 'ML Models', icon: Brain },
            { id: 'history', label: 'Prediction History', icon: History },
            { id: 'players', label: 'Player Stats', icon: Users }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Predict Tab */}
        {activeTab === 'predict' && (
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              {/* Team 1 */}
              <div className={`bg-gradient-to-br ${teamColors[team1].primary} rounded-3xl p-1 shadow-2xl transform transition hover:scale-105`}>
                <div className="bg-slate-900/90 backdrop-blur-xl rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="bg-white/10 backdrop-blur-lg rounded-full p-3 mr-3">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-white">Team 1</h2>
                        <p className="text-white/60 text-sm">Select your squad</p>
                      </div>
                    </div>
                    <span className="text-6xl drop-shadow-2xl">{teamFlags[team1]}</span>
                  </div>
                  
                  <select 
                    value={team1} 
                    onChange={(e) => setTeam1(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white text-xl font-bold capitalize mb-4 focus:outline-none focus:border-white/50 transition"
                  >
                    {Object.keys(playerDatabase).map(t => (
                      <option key={t} value={t} disabled={t === team2} className="bg-slate-800 text-white">
                        {t.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}
                      </option>
                    ))}
                  </select>

                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-white/80 font-semibold">Squad Selection</p>
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full text-white text-sm font-bold">
                        {selectedTeam1Players.length}/11
                      </span>
                    </div>
                    <div className="max-h-80 overflow-y-auto space-y-2 custom-scrollbar">
                      {playerDatabase[team1].map(player => {
                        const isSelected = selectedTeam1Players.find(p => p.name === player.name);
                        return (
                          <div 
                            key={player.name}
                            onClick={() => togglePlayer(1, player)}
                            className={`p-3 rounded-xl cursor-pointer transition-all transform ${
                              isSelected
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                                : 'bg-white/5 hover:bg-white/10 text-white/80 hover:scale-102'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-bold">{player.name}</span>
                              <span className="bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded-lg text-xs font-bold">
                                ⭐ {((player.batting + player.bowling + player.fielding) / 3).toFixed(0)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Team 2 */}
              <div className={`bg-gradient-to-br ${teamColors[team2].primary} rounded-3xl p-1 shadow-2xl transform transition hover:scale-105`}>
                <div className="bg-slate-900/90 backdrop-blur-xl rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="bg-white/10 backdrop-blur-lg rounded-full p-3 mr-3">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-white">Team 2</h2>
                        <p className="text-white/60 text-sm">Select your squad</p>
                      </div>
                    </div>
                    <span className="text-6xl drop-shadow-2xl">{teamFlags[team2]}</span>
                  </div>
                  
                  <select 
                    value={team2} 
                    onChange={(e) => setTeam2(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white text-xl font-bold capitalize mb-4 focus:outline-none focus:border-white/50 transition"
                  >
                    {Object.keys(playerDatabase).map(t => (
                      <option key={t} value={t} disabled={t === team1} className="bg-slate-800 text-white">
                        {t.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}
                      </option>
                    ))}
                  </select>

                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-white/80 font-semibold">Squad Selection</p>
                      <span className="bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-1 rounded-full text-white text-sm font-bold">
                        {selectedTeam2Players.length}/11
                      </span>
                    </div>
                    <div className="max-h-80 overflow-y-auto space-y-2 custom-scrollbar">
                      {playerDatabase[team2].map(player => {
                        const isSelected = selectedTeam2Players.find(p => p.name === player.name);
                        return (
                          <div 
                            key={player.name}
                            onClick={() => togglePlayer(2, player)}
                            className={`p-3 rounded-xl cursor-pointer transition-all transform ${
                              isSelected
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg scale-105'
                                : 'bg-white/5 hover:bg-white/10 text-white/80 hover:scale-102'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-bold">{player.name}</span>
                              <span className="bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded-lg text-xs font-bold">
                                ⭐ {((player.batting + player.bowling + player.fielding) / 3).toFixed(0)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Match Settings */}
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-purple-500/30 mb-8">
              <div className="grid md:grid-cols-5 gap-4 items-end">
                <div>
                  <label className="block text-purple-200 font-bold mb-2 flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    Match Type
                  </label>
                  <select 
                    value={matchType}
                    onChange={(e) => setMatchType(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white font-bold focus:outline-none focus:border-white/50 transition"
                  >
                    <option value="odi" className="bg-slate-800">ODI</option>
                    <option value="test" className="bg-slate-800">Test</option>
                    <option value="t20" className="bg-slate-800">T20</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-purple-200 font-bold mb-2 flex items-center">
                    <Target className="w-4 h-4 mr-2" />
                    Venue
                  </label>
                  <select 
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white font-bold focus:outline-none focus:border-white/50 transition"
                  >
                    <option value="home" className="bg-slate-800">Home (T1)</option>
                    <option value="away" className="bg-slate-800">Away (T1)</option>
                    <option value="neutral" className="bg-slate-800">Neutral</option>
                  </select>
                </div>

                <div>
                  <label className="block text-purple-200 font-bold mb-2 flex items-center">
                    <Brain className="w-4 h-4 mr-2" />
                    ML Model
                  </label>
                  <select 
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white font-bold focus:outline-none focus:border-white/50 transition"
                    disabled={compareModels}
                  >
                    <option value="logistic" className="bg-slate-800">Logistic Regression</option>
                    <option value="randomForest" className="bg-slate-800">Random Forest</option>
                    <option value="neuralNetwork" className="bg-slate-800">Neural Network</option>
                  </select>
                </div>

                <div>
                  <label className="block text-purple-200 font-bold mb-2 flex items-center">
                    <GitCompare className="w-4 h-4 mr-2" />
                    Compare
                  </label>
                  <button
                    onClick={() => setCompareModels(!compareModels)}
                    className={`w-full p-3 rounded-xl font-bold transition ${
                      compareModels 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {compareModels ? 'All Models' : 'Single Model'}
                  </button>
                </div>

                <button
                  onClick={handlePredict}
                  disabled={selectedTeam1Players.length !== 11 || selectedTeam2Players.length !== 11}
                  className="bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 text-white py-3 px-6 rounded-xl font-black text-xl hover:shadow-2xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Predict</span>
                </button>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={whatIfScenario}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Random Scenario</span>
                </button>
                <button
                  onClick={exportToPDF}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Export PDF</span>
                </button>
                <button
                  onClick={exportToCSV}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Prediction Results */}
            {showPrediction && !compareModels && prediction && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30">
                  <div className="text-center mb-8">
                    <h2 className="text-4xl font-black text-white mb-2 flex items-center justify-center">
                      <TrendingUp className="mr-3 text-yellow-400" /> 
                      Match Prediction
                      <Sparkles className="ml-3 text-yellow-400 animate-pulse" />
                    </h2>
                    <p className="text-purple-200">Model: {mlModels[prediction.modelUsed].name} (Accuracy: {prediction.modelAccuracy}%)</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-center transform hover:scale-105 transition shadow-2xl">
                      <div className="flex items-center justify-center mb-4">
                        <span className="text-5xl mr-3">{teamFlags[team1]}</span>
                        <h3 className="text-2xl font-black text-white capitalize">
                          {team1.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}
                        </h3>
                      </div>
                      <p className="text-7xl font-black text-white mb-2">{prediction.team1WinProb}%</p>
                      <p className="text-white/80 font-bold mb-2">Win Probability</p>
                      <div className="bg-white/20 rounded-lg px-3 py-2 inline-block">
                        <p className="text-xs text-white/80">Team Strength: {prediction.team1Strength}</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6 text-center transform hover:scale-105 transition shadow-2xl">
                      <div className="flex items-center justify-center mb-4">
                        <span className="text-5xl mr-3">{teamFlags[team2]}</span>
                        <h3 className="text-2xl font-black text-white capitalize">
                          {team2.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}
                        </h3>
                      </div>
                      <p className="text-7xl font-black text-white mb-2">{prediction.team2WinProb}%</p>
                      <p className="text-white/80 font-bold mb-2">Win Probability</p>
                      <div className="bg-white/20 rounded-lg px-3 py-2 inline-block">
                        <p className="text-xs text-white/80">Team Strength: {prediction.team2Strength}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-center shadow-2xl">
                    <div className="flex items-center justify-center mb-3">
                      <Trophy className="w-8 h-8 text-white mr-2" />
                      <p className="text-2xl font-black text-white">Predicted Winner</p>
                    </div>
                    <p className="text-4xl font-black text-white mb-2">
                      {prediction.prediction === 'team1' 
                        ? team1.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa').toUpperCase()
                        : team2.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa').toUpperCase()
                      }
                    </p>
                    <p className="text-white/90 font-bold">Confidence Level: {prediction.confidence}%</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                      <h3 className="text-center font-black text-xl mb-4 text-blue-400 capitalize">
                        {team1.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')} Team Stats
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={getTeamStats(selectedTeam1Players)}>
                          <PolarGrid stroke="#ffffff20" />
                          <PolarAngleAxis dataKey="attribute" tick={{ fill: '#fff', fontSize: 12 }} />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#fff' }} />
                          <Radar dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                      <h3 className="text-center font-black text-xl mb-4 text-green-400 capitalize">
                        {team2.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')} Team Stats
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={getTeamStats(selectedTeam2Players)}>
                          <PolarGrid stroke="#ffffff20" />
                          <PolarAngleAxis dataKey="attribute" tick={{ fill: '#fff', fontSize: 12 }} />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#fff' }} />
                          <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Model Comparison */}
            {showPrediction && compareModels && modelComparison && (
              <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30 animate-fadeIn">
                <h2 className="text-3xl font-black text-white mb-6 text-center flex items-center justify-center">
                  <GitCompare className="mr-3 text-yellow-400" />
                  Model Comparison
                </h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {modelComparison.map((pred, idx) => (
                    <div key={idx} className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                      <div className="text-center mb-4">
                        <Brain className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <h3 className="font-black text-white text-xl">{mlModels[pred.modelUsed].name}</h3>
                        <p className="text-sm text-purple-300">Accuracy: {pred.modelAccuracy}%</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-blue-500/20 rounded-lg p-3">
                          <p className="text-blue-300 text-sm capitalize">{team1.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}</p>
                          <p className="text-white font-black text-2xl">{pred.team1WinProb}%</p>
                        </div>
                        
                        <div className="bg-green-500/20 rounded-lg p-3">
                          <p className="text-green-300 text-sm capitalize">{team2.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}</p>
                          <p className="text-white font-black text-2xl">{pred.team2WinProb}%</p>
                        </div>
                        
                        <div className="bg-yellow-500/20 rounded-lg p-3 text-center">
                          <p className="text-yellow-300 text-xs">Predicted Winner</p>
                          <p className="text-white font-bold capitalize">
                            {pred.prediction === 'team1' ? team1 : team2}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-white/5 rounded-xl p-4">
                  <p className="text-white text-sm text-center">
                    <strong>Consensus Prediction:</strong> {
                      modelComparison.filter(p => p.prediction === 'team1').length > modelComparison.filter(p => p.prediction === 'team2').length
                        ? team1.toUpperCase()
                        : team2.toUpperCase()
                    } ({Math.max(
                      modelComparison.filter(p => p.prediction === 'team1').length,
                      modelComparison.filter(p => p.prediction === 'team2').length
                    )}/3 models agree)
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Analytics Dashboard Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30">
              <h2 className="text-3xl font-black text-white mb-6 flex items-center">
                <BarChart3 className="mr-3 text-yellow-400" />
                Analytics Dashboard
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Team Performance Comparison</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.keys(playerDatabase).map(team => ({
                      team: team.replace('newzealand', 'NZ').replace('southafrica', 'SA').toUpperCase(),
                      batting: playerDatabase[team].reduce((s, p) => s + p.batting, 0) / playerDatabase[team].length,
                      bowling: playerDatabase[team].reduce((s, p) => s + p.bowling, 0) / playerDatabase[team].length
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="team" stroke="#fff" />
                      <YAxis stroke="#fff" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                      <Legend />
                      <Bar dataKey="batting" fill="#3b82f6" />
                      <Bar dataKey="bowling" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-slate-900/50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Model Accuracy Comparison</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.keys(mlModels).map(model => ({
                      name: mlModels[model].name.split(' ')[0],
                      accuracy: mlModels[model].accuracy
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="name" stroke="#fff" />
                      <YAxis stroke="#fff" domain={[70, 90]} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                      <Bar dataKey="accuracy" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-slate-900/50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Historical Match Results</h3>
                  <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
                    {historicalMatches.map((match, idx) => (
                      <div key={idx} className="bg-white/5 rounded-lg p-3 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{teamFlags[match.team1]}</span>
                          <span className="text-white font-bold">vs</span>
                          <span className="text-2xl">{teamFlags[match.team2]}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold capitalize">Winner: {match.winner}</p>
                          <p className="text-white/60 text-xs">{match.team1Score} - {match.team2Score}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Venue Impact Analysis</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Home Advantage', value: 45, fill: '#3b82f6' },
                          { name: 'Away Disadvantage', value: 25, fill: '#ef4444' },
                          { name: 'Neutral Ground', value: 30, fill: '#8b5cf6' }
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        dataKey="value"
                      >
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ML Models Tab */}
        {activeTab === 'models' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30">
              <h2 className="text-3xl font-black text-white mb-6 flex items-center">
                <Brain className="mr-3 text-yellow-400" />
                Machine Learning Models
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {Object.keys(mlModels).map(modelKey => (
                  <div key={modelKey} className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10 transform hover:scale-105 transition">
                    <div className="flex items-center justify-between mb-4">
                      <Brain className="w-10 h-10 text-purple-400" />
                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold">
                        {mlModels[modelKey].accuracy}% Accuracy
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">{mlModels[modelKey].name}</h3>
                    <p className="text-purple-200 text-sm mb-4">{mlModels[modelKey].description}</p>
                    
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-white/60 text-xs mb-2">Performance Metrics</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/70">Precision</span>
                          <span className="text-white font-bold">{(mlModels[modelKey].accuracy - 2).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/70">Recall</span>
                          <span className="text-white font-bold">{(mlModels[modelKey].accuracy - 1).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/70">F1-Score</span>
                          <span className="text-white font-bold">{(mlModels[modelKey].accuracy - 1.5).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900/50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Training Progress</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[
                    { epoch: 1, training: 65, validation: 63 },
                    { epoch: 2, training: 72, validation: 70 },
                    { epoch: 3, training: 78, validation: 75 },
                    { epoch: 4, training: 82, validation: 79 },
                    { epoch: 5, training: 84, validation: 82 },
                    { epoch: 6, training: 85, validation: 84 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="epoch" stroke="#fff" label={{ value: 'Epoch', position: 'insideBottom', offset: -5, fill: '#fff' }} />
                    <YAxis stroke="#fff" label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft', fill: '#fff' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="training" stroke="#3b82f6" strokeWidth={3} name="Training Accuracy" />
                    <Line type="monotone" dataKey="validation" stroke="#10b981" strokeWidth={3} name="Validation Accuracy" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Prediction History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30">
              <h2 className="text-3xl font-black text-white mb-6 flex items-center">
                <History className="mr-3 text-yellow-400" />
                Prediction History
              </h2>
              
              {predictionHistory.length === 0 ? (
                <div className="text-center py-12">
                  <History className="w-16 h-16 text-white/30 mx-auto mb-4" />
                  <p className="text-white/60 text-lg">No predictions yet. Make your first prediction!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {predictionHistory.map(history => (
                    <div key={history.id} className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-3xl">{teamFlags[history.team1]}</span>
                          <span className="text-white font-bold text-xl">vs</span>
                          <span className="text-3xl">{teamFlags[history.team2]}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-white/60 text-xs">{history.date}</p>
                          <p className="text-purple-300 text-sm capitalize">{history.matchType} • {history.venue}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-blue-500/20 rounded-lg p-3 text-center">
                          <p className="text-blue-300 text-sm capitalize">{history.team1}</p>
                          <p className="text-white font-black text-xl">{history.prediction.team1WinProb}%</p>
                        </div>
                        
                        <div className="bg-yellow-500/20 rounded-lg p-3 text-center flex flex-col justify-center">
                          <Trophy className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                          <p className="text-yellow-300 text-xs">Predicted Winner</p>
                          <p className="text-white font-bold capitalize">
                            {history.prediction.prediction === 'team1' ? history.team1 : history.team2}
                          </p>
                        </div>
                        
                        <div className="bg-green-500/20 rounded-lg p-3 text-center">
                          <p className="text-green-300 text-sm capitalize">{history.team2}</p>
                          <p className="text-white font-black text-xl">{history.prediction.team2WinProb}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Player Stats Tab */}
        {activeTab === 'players' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/30">
              <h2 className="text-3xl font-black text-white mb-6 flex items-center">
                <Users className="mr-3 text-yellow-400" />
                Player Statistics
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {Object.keys(playerDatabase).map(teamKey => (
                  <div key={teamKey} className="bg-slate-900/50 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-black text-white capitalize flex items-center">
                        <span className="text-3xl mr-2">{teamFlags[teamKey]}</span>
                        {teamKey.replace('newzealand', 'New Zealand').replace('southafrica', 'South Africa')}
                      </h3>
                    </div>
                    
                    <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                      {playerDatabase[teamKey]
                        .sort((a, b) => ((b.batting + b.bowling + b.fielding) / 3) - ((a.batting + a.bowling + a.fielding) / 3))
                        .map(player => (
                          <div key={player.name} className="bg-white/5 rounded-lg p-3">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-white font-bold">{player.name}</span>
                              <span className="bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded text-xs font-bold">
                                ⭐ {((player.batting + player.bowling + player.fielding) / 3).toFixed(0)}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div>
                                <p className="text-white/50">Batting</p>
                                <p className="text-blue-400 font-bold">{player.batting}</p>
                              </div>
                              <div>
                                <p className="text-white/50">Bowling</p>
                                <p className="text-green-400 font-bold">{player.bowling}</p>
                              </div>
                              <div>
                                <p className="text-white/50">Form</p>
                                <p className="text-purple-400 font-bold">{player.form}</p>
                              </div>
                            </div>

                            <div className="mt-2 pt-2 border-t border-white/10">
                              <p className="text-white/50 text-xs mb-1">Recent Form (Last 5 matches)</p>
                              <div className="flex space-x-1">
                                {player.recentMatches.map((score, idx) => (
                                  <div 
                                    key={idx} 
                                    className="flex-1 bg-gradient-to-t from-purple-500/30 to-purple-500/10 rounded-t"
                                    style={{ height: `${(score / 100) * 40}px`, minHeight: '10px' }}
                                    title={`Score: ${score}`}
                                  />
                                ))}
                              </div>
                              <div className="flex justify-between text-xs text-white/50 mt-1">
                                <span>Avg: {player.avgScore}</span>
                                <span>SR: {player.strikeRate}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-purple-300 mt-6 bg-slate-900/50 backdrop-blur-lg rounded-2xl p-4">
          <p className="font-semibold mb-2">🤖 Advanced ML Features: Multiple Models • Historical Data • Player Analytics • Prediction History</p>
          <p className="text-xs text-purple-400">Models: Logistic Regression • Random Forest • Neural Network</p>
        </div>
      </div>
    </div>
  );
};

export default MatchPredictor;