
import { useLanguage } from '../context/LanguageContext';

function YieldPrediction() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'దిగుబడి అంచనా' : 'Yield Prediction',
    description: isTelugu
      ? 'వ్యవసాయ, నేల మరియు వాతావరణ పరిస్థితుల ఆధారంగా పంట దిగుబడిని అంచనా వేయండి.'
      : 'Estimate crop yield based on farm, soil, and weather conditions.',
    farmDetails: isTelugu ? 'వ్యవసాయ వివరాలు' : 'Farm Details',
    crop: isTelugu ? 'పంట పేరు' : 'Crop Name',
    cropPlaceholder: isTelugu ? 'పంట పేరును నమోదు చేయండి' : 'Enter crop name',
    location: isTelugu ? 'వ్యవసాయ స్థలం' : 'Farm Location',
    locationPlaceholder: isTelugu ? 'వ్యవసాయ స్థలాన్ని నమోదు చేయండి' : 'Enter farm location',
    season: isTelugu ? 'పంట కాలం' : 'Season',
    selectSeason: isTelugu ? 'పంట కాలాన్ని ఎంచుకోండి' : 'Select season',
    kharif: isTelugu ? 'ఖరీఫ్' : 'Kharif',
    rabi: isTelugu ? 'రబీ' : 'Rabi',
    zaid: isTelugu ? 'జైద్' : 'Zaid',
    predict: isTelugu ? 'దిగుబడిని అంచనా వేయండి' : 'Predict Yield',
    estimated: isTelugu ? 'అంచనా వేసిన దిగుబడి' : 'Estimated Yield',
    yield: isTelugu ? 'దిగుబడి' : 'Yield',
    unit: isTelugu ? 'యూనిట్: హెక్టారుకు టన్నులు' : 'Unit: Tonnes per hectare',
    information: isTelugu
      ? 'సమాచారం: అంచనా వేసిన దిగుబడి వివరాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Information: Details about the predicted yield will appear here.',
    summary: isTelugu ? 'నేల మరియు వాతావరణ సారాంశం' : 'Soil and Weather Summary',
    summaryMessage: isTelugu
      ? 'నేల మరియు వాతావరణ వివరాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Soil and weather details will appear here.',
    compare: isTelugu ? 'పంటలను పోల్చండి' : 'Compare Crops',
    explanation: isTelugu ? 'వివరణను చూడండి' : 'View Explanation'
  };

  return (
    <div className="yield-prediction">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.farmDetails}</h2>

      <label>{t.crop}</label>
      <input type="text" placeholder={t.cropPlaceholder} />

      <label>{t.location}</label>
      <input type="text" placeholder={t.locationPlaceholder} />

      <label>{t.season}</label>
      <select defaultValue="">
        <option value="" disabled>{t.selectSeason}</option>
        <option value="Kharif">{t.kharif}</option>
        <option value="Rabi">{t.rabi}</option>
        <option value="Zaid">{t.zaid}</option>
      </select>

      <button type="button">{t.predict}</button>

      <h2>{t.estimated}</h2>
      <p>{t.yield}: --</p>
      <p>{t.unit}</p>
      <p>{t.information}</p>

      <h2>{t.summary}</h2>
      <p>{t.summaryMessage}</p>

      <button type="button">{t.compare}</button>
      <button type="button">{t.explanation}</button>
    </div>
  );
}

export default YieldPrediction;
