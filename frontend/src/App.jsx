import './App.css';
import { Routes, Route, Link } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Registration';
import ForgotPassword from './pages/ForgotPassword';
import FarmerDashboard from './pages/FarmerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import FarmerProfile from './pages/FarmerProfile';
import SoilDataEntry from './pages/SoilDataEntry';
import SoilHealthCardUpload from './pages/SoilHealthCardUpload';
import WeatherInformation from './pages/WeatherInformation';
import CropRecommendation from './pages/CropRecommendation';
import YieldPrediction from './pages/YieldPrediction';
import SHAPExplanation from './pages/SHAPExplanation';
import TeluguAdvisory from './pages/TeluguAdvisory';
import AIFarmingAssistant from './pages/AIFarmingAssistant';
import PredictionHistory from './pages/PredictionHistory';
import HelpSupport from './pages/HelpSupport';
import CropComparison from './pages/CropComparison';

function LandingPage() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">CropIntel</h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
      </nav>

      <section className="hero" id="home">
        <h2>Smart Agriculture Monitoring System</h2>

        <p>
          Empowering farmers with intelligent crop monitoring,
          weather insights and agricultural information.
        </p>

        <Link to="/register">
          <button>Get Started</button>
        </Link>

        <a href="#features">
          <button>Learn More</button>
        </a>
      </section>

      <section className="features" id="features">
        <h2>Our Features</h2>

        <p className="features-intro">
          Smart solutions to support modern agriculture.
        </p>

        <div className="feature-container">
          <div className="feature-card">
            <h3>🌱 Crop Monitoring</h3>
            <p>Monitor crop conditions and receive useful agricultural insights.</p>
          </div>

          <div className="feature-card">
            <h3>🌦️ Weather Updates</h3>
            <p>Get weather information to support better farming decisions.</p>
          </div>

          <div className="feature-card">
            <h3>📊 Smart Insights</h3>
            <p>Access intelligent information for improved crop management.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About CropIntel</h2>
        <p>
          CropIntel is a smart agriculture monitoring system designed
          to support farmers with useful crop information, weather
          updates and intelligent agricultural insights.
          Our goal is to make farming information more accessible
          and help farmers make informed decisions.
        </p>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>Have questions about CropIntel? We are here to help you.</p>
        <p>Email: support@cropintel.com</p>
      </section>

      <footer className="footer">
        <h3>CropIntel</h3>
        <p>Smart Agriculture Monitoring System</p>
        <p>© 2026 CropIntel. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
      <Route path="/officer-dashboard" element={<OfficerDashboard />} />
      <Route path="/farmer-profile" element={<FarmerProfile />} />

      <Route path="/soil-data-entry" element={<SoilDataEntry />} />
      <Route path="/soil-health-card" element={<SoilHealthCardUpload />} />
      <Route path="/weather" element={<WeatherInformation />} />
      <Route path="/crop-recommendation" element={<CropRecommendation />} />
      <Route path="/yield-prediction" element={<YieldPrediction />} />
      <Route path="/shap-explanation" element={<SHAPExplanation />} />
      <Route path="/telugu-advisory" element={<TeluguAdvisory />} />
      <Route path="/ai-assistant" element={<AIFarmingAssistant />} />
      <Route path="/prediction-history" element={<PredictionHistory />} />
      <Route path="/help-support" element={<HelpSupport />} />
      <Route path="/crop-comparison" element={<CropComparison />} />
    </Routes>
  );
}

export default App;