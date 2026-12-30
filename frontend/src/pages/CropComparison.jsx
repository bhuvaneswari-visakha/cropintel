
import { useLanguage } from '../context/LanguageContext';

function CropComparison() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'పంటల పోలిక' : 'Crop Comparison',
    description: isTelugu
      ? 'మీ వ్యవసాయ భూమికి అత్యంత అనుకూలమైన పంటను గుర్తించడానికి పంటలను పోల్చండి.'
      : 'Compare crops to identify the most suitable option for your farm.',
    selectCrops: isTelugu ? 'పంటలను ఎంచుకోండి' : 'Select Crops',
    crop1: isTelugu ? 'పంట 1' : 'Crop 1',
    crop2: isTelugu ? 'పంట 2' : 'Crop 2',
    crop3: isTelugu ? 'పంట 3 (ఐచ్ఛికం)' : 'Crop 3 (Optional)',
    placeholder1: isTelugu ? 'మొదటి పంట పేరును నమోదు చేయండి' : 'Enter first crop',
    placeholder2: isTelugu ? 'రెండవ పంట పేరును నమోదు చేయండి' : 'Enter second crop',
    placeholder3: isTelugu ? 'మూడవ పంట పేరును నమోదు చేయండి' : 'Enter third crop',
    compare: isTelugu ? 'పంటలను పోల్చండి' : 'Compare Crops',
    results: isTelugu ? 'పోలిక ఫలితాలు' : 'Comparison Results',
    suitability: isTelugu ? 'అనుకూలత స్కోర్' : 'Suitability Score',
    yield: isTelugu ? 'అంచనా దిగుబడి' : 'Estimated Yield',
    soil: isTelugu ? 'నేల అనుకూలత' : 'Soil Compatibility',
    weather: isTelugu ? 'వాతావరణ అనుకూలత' : 'Weather Suitability',
    best: isTelugu ? 'ఉత్తమ పంటను ఎంచుకోండి' : 'Select Best Crop',
    details: isTelugu ? 'పంట వివరాలను చూడండి' : 'View Crop Details',
    back: isTelugu ? 'వెనుకకు' : 'Back'
  };

  return (
    <div className="crop-comparison">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.selectCrops}</h2>

      <label>{t.crop1}</label>
      <input type="text" placeholder={t.placeholder1} />

      <label>{t.crop2}</label>
      <input type="text" placeholder={t.placeholder2} />

      <label>{t.crop3}</label>
      <input type="text" placeholder={t.placeholder3} />

      <button type="button">{t.compare}</button>

      <h2>{t.results}</h2>

      <p>{t.suitability}: --</p>
      <p>{t.yield}: --</p>
      <p>{t.soil}: --</p>
      <p>{t.weather}: --</p>

      <button type="button">{t.best}</button>
      <button type="button">{t.details}</button>
      <button type="button" onClick={() => window.history.back()}>
        {t.back}
      </button>
    </div>
  );
}

export default CropComparison;
