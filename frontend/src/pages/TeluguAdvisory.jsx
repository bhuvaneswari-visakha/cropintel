
import { useLanguage } from '../context/LanguageContext';

function TeluguAdvisory() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'తెలుగు వ్యవసాయ సలహాలు' : 'Telugu Farming Advisory',
    description: isTelugu
      ? 'తెలుగులో ఉపయోగకరమైన వ్యవసాయ సలహాలను పొందండి.'
      : 'Get useful farming advice in Telugu.',
    weather: isTelugu ? 'వాతావరణ ఆధారిత సలహాలు' : 'Weather-Based Advice',
    weatherMessage: isTelugu
      ? 'వాతావరణ ఆధారిత సూచనలు ఇక్కడ కనిపిస్తాయి.'
      : 'Weather-based suggestions will appear here.',
    soil: isTelugu ? 'నేల ఆరోగ్య సూచనలు' : 'Soil Health Suggestions',
    soilMessage: isTelugu
      ? 'నేల ఆరోగ్య సిఫార్సులు ఇక్కడ కనిపిస్తాయి.'
      : 'Soil health recommendations will appear here.',
    practices: isTelugu ? 'వ్యవసాయ పద్ధతులు' : 'Farming Practices',
    practicesMessage: isTelugu
      ? 'సిఫార్సు చేసిన వ్యవసాయ పద్ధతులు ఇక్కడ కనిపిస్తాయి.'
      : 'Recommended farming practices will appear here.',
    crop: isTelugu ? 'పంట సలహాలు' : 'Crop Advisory',
    cropMessage: isTelugu
      ? 'పంటకు సంబంధించిన ప్రత్యేక సలహాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Crop-specific advice will appear here.',
    water: isTelugu ? 'నీరు మరియు ఎరువుల సూచనలు' : 'Water and Fertilizer Tips',
    waterMessage: isTelugu
      ? 'నీరు మరియు ఎరువులకు సంబంధించిన సూచనలు ఇక్కడ కనిపిస్తాయి.'
      : 'Water and fertilizer suggestions will appear here.',
    listen: isTelugu ? 'సలహాలను వినండి' : 'Listen to Advisory',
    download: isTelugu ? 'PDF డౌన్‌లోడ్ చేయండి' : 'Download PDF'
  };

  return (
    <div className="telugu-advisory">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.weather}</h2>
      <p>{t.weatherMessage}</p>

      <h2>{t.soil}</h2>
      <p>{t.soilMessage}</p>

      <h2>{t.practices}</h2>
      <p>{t.practicesMessage}</p>

      <h2>{t.crop}</h2>
      <p>{t.cropMessage}</p>

      <h2>{t.water}</h2>
      <p>{t.waterMessage}</p>

      <div className="advisory-buttons">
        <button type="button">{t.listen}</button>
        <button type="button">{t.download}</button>
      </div>
    </div>
  );
}

export default TeluguAdvisory;
