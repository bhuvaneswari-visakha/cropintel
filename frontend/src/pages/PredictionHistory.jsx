
import { useLanguage } from '../context/LanguageContext';

function PredictionHistory() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'అంచనాల చరిత్ర' : 'Prediction History',
    description: isTelugu
      ? 'మీ గత పంట సిఫార్సులు మరియు దిగుబడి అంచనాలను చూడండి.'
      : 'View your previous crop recommendations and yield predictions.',
    searchFilter: isTelugu ? 'శోధన మరియు ఫిల్టర్' : 'Search and Filter',
    searchCrop: isTelugu ? 'పంట పేరుతో శోధించండి' : 'Search by Crop',
    cropPlaceholder: isTelugu ? 'పంట పేరు నమోదు చేయండి' : 'Enter crop name',
    filterDate: isTelugu ? 'తేదీ ద్వారా ఫిల్టర్ చేయండి' : 'Filter by Date',
    filterSeason: isTelugu ? 'పంట కాలం ద్వారా ఫిల్టర్ చేయండి' : 'Filter by Season',
    selectSeason: isTelugu ? 'పంట కాలాన్ని ఎంచుకోండి' : 'Select season',
    kharif: isTelugu ? 'ఖరీఫ్' : 'Kharif',
    rabi: isTelugu ? 'రబీ' : 'Rabi',
    zaid: isTelugu ? 'జాయిద్' : 'Zaid',
    previous: isTelugu ? 'గత అంచనాలు' : 'Previous Predictions',
    predictionDate: isTelugu ? 'అంచనా తేదీ' : 'Prediction Date',
    farmLocation: isTelugu ? 'వ్యవసాయ భూమి స్థానం' : 'Farm Location',
    soilDetails: isTelugu ? 'నేల వివరాలు' : 'Soil Details',
    recommendedCrop: isTelugu ? 'సిఫార్సు చేసిన పంట' : 'Recommended Crop',
    estimatedYield: isTelugu ? 'అంచనా దిగుబడి' : 'Estimated Yield',
    viewDetails: isTelugu ? 'వివరాలను చూడండి' : 'View Details'
  };

  return (
    <div className="prediction-history">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.searchFilter}</h2>

      <label>{t.searchCrop}</label>
      <input
        type="text"
        placeholder={t.cropPlaceholder}
      />

      <label>{t.filterDate}</label>
      <input type="date" />

      <label>{t.filterSeason}</label>
      <select defaultValue="">
        <option value="" disabled>{t.selectSeason}</option>
        <option value="Kharif">{t.kharif}</option>
        <option value="Rabi">{t.rabi}</option>
        <option value="Zaid">{t.zaid}</option>
      </select>

      <h2>{t.previous}</h2>

      <div className="history-item">
        <p>{t.predictionDate}: --</p>
        <p>{t.farmLocation}: --</p>
        <p>{t.soilDetails}: --</p>
        <p>{t.recommendedCrop}: --</p>
        <p>{t.estimatedYield}: --</p>
        <button type="button">{t.viewDetails}</button>
      </div>
    </div>
  );
}

export default PredictionHistory;
