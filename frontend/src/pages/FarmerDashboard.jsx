
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

function FarmerDashboard() {
  const { language, setLanguage } = useLanguage();

  const isTelugu = language === 'Telugu';

  const translations = {
    title: isTelugu ? 'రైతు డాష్‌బోర్డ్' : 'Farmer Dashboard',
    welcome: isTelugu ? 'క్రాప్‌ఇంటెల్‌కు స్వాగతం!' : 'Welcome to CropIntel!',
    selectLanguage: isTelugu ? 'భాషను ఎంచుకోండి' : 'Select Language',
    profile: isTelugu ? 'రైతు ప్రొఫైల్' : 'Farmer Profile',
    soil: isTelugu ? 'నేల వివరాల నమోదు' : 'Soil Data Entry',
    soilDesc: isTelugu ? 'మీ నేల వివరాలను నమోదు చేయండి.' : 'Enter and manage your soil details.',
    card: isTelugu ? 'నేల ఆరోగ్య కార్డు' : 'Soil Health Card',
    cardDesc: isTelugu ? 'మీ నేల ఆరోగ్య కార్డును అప్‌లోడ్ చేయండి.' : 'Upload and view your soil health card.',
    weather: isTelugu ? 'వాతావరణ సమాచారం' : 'Weather Information',
    weatherDesc: isTelugu ? 'ప్రస్తుత వాతావరణం మరియు సూచనలను చూడండి.' : 'View current weather and forecasts.',
    crop: isTelugu ? 'పంట సిఫార్సు' : 'Crop Recommendation',
    cropDesc: isTelugu ? 'మీ పొలానికి తగిన పంటలను కనుగొనండి.' : 'Find suitable crops for your farm.',
    yield: isTelugu ? 'దిగుబడి అంచనా' : 'Yield Prediction',
    yieldDesc: isTelugu ? 'అంచనా వేసిన పంట దిగుబడిని చూడండి.' : 'View estimated crop yield.',
    assistant: isTelugu ? 'AI వ్యవసాయ సహాయకుడు' : 'AI Farming Assistant',
    assistantDesc: isTelugu ? 'చాట్ మరియు వాయిస్ ద్వారా వ్యవసాయ సలహాలు పొందండి.' : 'Get farming guidance through chat and voice.',
    history: isTelugu ? 'అంచనాల చరిత్ర' : 'Prediction History',
    historyDesc: isTelugu ? 'గత పంట అంచనాలను చూడండి.' : 'View previous crop predictions.',
    advisory: isTelugu ? 'తెలుగు వ్యవసాయ సలహాలు' : 'Telugu Advisory',
    advisoryDesc: isTelugu ? 'తెలుగులో వ్యవసాయ సలహాలు పొందండి.' : 'Get farming advice in Telugu.',
    comparison: isTelugu ? 'పంటల పోలిక' : 'Crop Comparison',
    comparisonDesc: isTelugu ? 'మీ పొలానికి తగిన పంటలను పోల్చండి.' : 'Compare suitable crops for your farm.',
    help: isTelugu ? 'సహాయం మరియు మద్దతు' : 'Help & Support'
  };

  const cards = [
    { title: translations.soil, desc: translations.soilDesc, link: '/soil-data-entry' },
    { title: translations.card, desc: translations.cardDesc, link: '/soil-health-card' },
    { title: translations.weather, desc: translations.weatherDesc, link: '/weather' },
    { title: translations.crop, desc: translations.cropDesc, link: '/crop-recommendation' },
    { title: translations.yield, desc: translations.yieldDesc, link: '/yield-prediction' },
    { title: translations.assistant, desc: translations.assistantDesc, link: '/ai-assistant' },
    { title: translations.history, desc: translations.historyDesc, link: '/prediction-history' },
    { title: translations.advisory, desc: translations.advisoryDesc, link: '/telugu-advisory' },
    { title: translations.comparison, desc: translations.comparisonDesc, link: '/crop-comparison' }
  ];

  return (
    <div className="farmer-dashboard">
      <header>
        <PageHeader
          title={translations.title}
          description={translations.welcome}
        />

        <label>{translations.selectLanguage}</label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="English">English</option>
          <option value="Telugu">తెలుగు</option>
        </select>

        <p>
          <Link to="/farmer-profile">{translations.profile}</Link>
        </p>
      </header>

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div className="dashboard-card" key={card.link}>
            <h3>
              <Link to={card.link}>{card.title}</Link>
            </h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>

      <footer>
        <Link to="/help-support">{translations.help}</Link>
      </footer>
    </div>
  );
}

export default FarmerDashboard;
