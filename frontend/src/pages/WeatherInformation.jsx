
import { useLanguage } from '../context/LanguageContext';

function WeatherInformation() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'వాతావరణ సమాచారం' : 'Weather Information',
    description: isTelugu
      ? 'ప్రస్తుత వాతావరణ పరిస్థితులు మరియు రాబోయే వాతావరణ సూచనలను తెలుసుకోండి.'
      : 'Check current weather conditions and upcoming forecasts.',
    district: isTelugu ? 'జిల్లా' : 'District',
    districtPlaceholder: isTelugu ? 'జిల్లాను నమోదు చేయండి' : 'Enter district',
    mandal: isTelugu ? 'మండలం' : 'Mandal',
    mandalPlaceholder: isTelugu ? 'మండలాన్ని నమోదు చేయండి' : 'Enter mandal',
    village: isTelugu ? 'గ్రామం' : 'Village',
    villagePlaceholder: isTelugu ? 'గ్రామాన్ని నమోదు చేయండి' : 'Enter village',
    getWeather: isTelugu ? 'వాతావరణ సమాచారాన్ని పొందండి' : 'Get Weather Information',
    current: isTelugu ? 'ప్రస్తుత వాతావరణం' : 'Current Weather',
    temperature: isTelugu ? 'ఉష్ణోగ్రత' : 'Temperature',
    humidity: isTelugu ? 'తేమ' : 'Humidity',
    rainfall: isTelugu ? 'వర్షపాతం' : 'Rainfall',
    expectedRainfall: isTelugu ? 'ఆశించిన వర్షపాతం' : 'Expected Rainfall',
    forecast: isTelugu ? 'వాతావరణ సూచన' : 'Weather Forecast',
    forecastMessage: isTelugu
      ? 'వాతావరణ సూచన సమాచారం ఇక్కడ కనిపిస్తుంది.'
      : 'Forecast information will appear here.',
    alerts: isTelugu ? 'వాతావరణ హెచ్చరికలు' : 'Weather Alerts',
    alertsMessage: isTelugu
      ? 'వాతావరణ హెచ్చరికలు ఇక్కడ కనిపిస్తాయి.'
      : 'Weather alerts will appear here.'
  };

  return (
    <div className="weather-information">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>{t.district}</label>
        <input type="text" placeholder={t.districtPlaceholder} />

        <label>{t.mandal}</label>
        <input type="text" placeholder={t.mandalPlaceholder} />

        <label>{t.village}</label>
        <input type="text" placeholder={t.villagePlaceholder} />

        <button type="button">{t.getWeather}</button>
      </form>

      <h2>{t.current}</h2>
      <p>{t.temperature}: --</p>
      <p>{t.humidity}: --</p>
      <p>{t.rainfall}: --</p>
      <p>{t.expectedRainfall}: --</p>

      <h2>{t.forecast}</h2>
      <p>{t.forecastMessage}</p>

      <h2>{t.alerts}</h2>
      <p>{t.alertsMessage}</p>
    </div>
  );
}

export default WeatherInformation;
