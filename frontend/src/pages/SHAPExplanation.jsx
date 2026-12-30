
import { useLanguage } from '../context/LanguageContext';

function SHAPExplanation() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'SHAP వివరణ' : 'SHAP Explanation',
    description: isTelugu
      ? 'ఒక నిర్దిష్ట పంట ఎందుకు సిఫార్సు చేయబడిందో అర్థం చేసుకోండి.'
      : 'Understand why a particular crop was recommended.',
    recommended: isTelugu ? 'సిఫార్సు చేసిన పంట' : 'Recommended Crop',
    cropMessage: isTelugu
      ? 'పంట పేరు ఇక్కడ కనిపిస్తుంది.'
      : 'Crop name will appear here.',
    score: isTelugu ? 'అనుకూలత స్కోర్' : 'Suitability Score',
    soil: isTelugu ? 'నేల ప్రభావం' : 'Soil Impact',
    soilMessage: isTelugu
      ? 'సిఫార్సును ప్రభావితం చేసే నేల అంశాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Soil factors affecting the recommendation will appear here.',
    weather: isTelugu
      ? 'వాతావరణం మరియు వర్షపాతం ప్రభావం'
      : 'Weather and Rainfall Impact',
    weatherMessage: isTelugu
      ? 'సిఫార్సును ప్రభావితం చేసే వాతావరణ అంశాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Weather factors affecting the recommendation will appear here.',
    importance: isTelugu ? 'ఫీచర్ల ప్రాముఖ్యత' : 'Feature Importance',
    importanceMessage: isTelugu
      ? 'ఫీచర్ల ప్రాముఖ్యత చార్ట్ ఇక్కడ కనిపిస్తుంది.'
      : 'Feature importance chart will appear here.',
    positive: isTelugu ? 'అనుకూల అంశాలు' : 'Positive Factors',
    positiveMessage: isTelugu
      ? 'అనుకూల అంశాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Positive factors will appear here.',
    negative: isTelugu ? 'ప్రతికూల అంశాలు' : 'Negative Factors',
    negativeMessage: isTelugu
      ? 'ప్రతికూల అంశాలు ఇక్కడ కనిపిస్తాయి.'
      : 'Negative factors will appear here.'
  };

  return (
    <div className="shap-explanation">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.recommended}</h2>
      <p>{t.cropMessage}</p>

      <h2>{t.score}</h2>
      <p>--</p>

      <h2>{t.soil}</h2>
      <p>{t.soilMessage}</p>

      <h2>{t.weather}</h2>
      <p>{t.weatherMessage}</p>

      <h2>{t.importance}</h2>
      <p>{t.importanceMessage}</p>

      <h2>{t.positive}</h2>
      <p>{t.positiveMessage}</p>

      <h2>{t.negative}</h2>
      <p>{t.negativeMessage}</p>
    </div>
  );
}

export default SHAPExplanation;
