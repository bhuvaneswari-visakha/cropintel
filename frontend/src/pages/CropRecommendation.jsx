
import { useLanguage } from '../context/LanguageContext';

function CropRecommendation() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'పంట సిఫార్సు' : 'Crop Recommendation',
    description: isTelugu
      ? 'మీ వ్యవసాయ పరిస్థితులకు అనుగుణంగా సరైన పంట సిఫార్సులను పొందండి.'
      : 'Get suitable crop recommendations based on your farm conditions.',
    farmDetails: isTelugu ? 'వ్యవసాయ వివరాలు' : 'Farm Details',
    soil: isTelugu ? 'నేల సమాచారం' : 'Soil Information',
    soilPlaceholder: isTelugu ? 'నేల వివరాలను నమోదు చేయండి' : 'Enter soil details',
    location: isTelugu ? 'వ్యవసాయ స్థలం' : 'Farm Location',
    locationPlaceholder: isTelugu ? 'వ్యవసాయ స్థలాన్ని నమోదు చేయండి' : 'Enter farm location',
    weather: isTelugu ? 'వాతావరణ సమాచారం' : 'Weather Information',
    weatherPlaceholder: isTelugu ? 'వాతావరణ వివరాలను నమోదు చేయండి' : 'Enter weather details',
    season: isTelugu ? 'పంట కాలం' : 'Season',
    selectSeason: isTelugu ? 'పంట కాలాన్ని ఎంచుకోండి' : 'Select season',
    kharif: isTelugu ? 'ఖరీఫ్' : 'Kharif',
    rabi: isTelugu ? 'రబీ' : 'Rabi',
    zaid: isTelugu ? 'జైద్' : 'Zaid',
    getRecommendation: isTelugu ? 'పంట సిఫార్సును పొందండి' : 'Get Crop Recommendation',
    recommended: isTelugu ? 'సిఫార్సు చేసిన పంట' : 'Recommended Crop',
    recommendedMessage: isTelugu
      ? 'సిఫార్సు చేసిన పంట ఇక్కడ కనిపిస్తుంది.'
      : 'Recommended crop will appear here.',
    score: isTelugu ? 'సిఫార్సు స్కోర్' : 'Recommendation Score',
    alternatives: isTelugu ? 'ప్రత్యామ్నాయ పంటలు' : 'Alternative Crops',
    alternativesMessage: isTelugu
      ? 'ప్రత్యామ్నాయ పంటల సూచనలు ఇక్కడ కనిపిస్తాయి.'
      : 'Alternative crop suggestions will appear here.'
  };

  return (
    <div className="crop-recommendation">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.farmDetails}</h2>

      <label>{t.soil}</label>
      <input type="text" placeholder={t.soilPlaceholder} />

      <label>{t.location}</label>
      <input type="text" placeholder={t.locationPlaceholder} />

      <label>{t.weather}</label>
      <input type="text" placeholder={t.weatherPlaceholder} />

      <label>{t.season}</label>
      <select defaultValue="">
        <option value="" disabled>{t.selectSeason}</option>
        <option value="Kharif">{t.kharif}</option>
        <option value="Rabi">{t.rabi}</option>
        <option value="Zaid">{t.zaid}</option>
      </select>

      <button type="button">{t.getRecommendation}</button>

      <h2>{t.recommended}</h2>
      <p>{t.recommendedMessage}</p>

      <h2>{t.score}</h2>
      <p>--</p>

      <h2>{t.alternatives}</h2>
      <p>{t.alternativesMessage}</p>
    </div>
  );
}

export default CropRecommendation;
