
import { useLanguage } from '../context/LanguageContext';

function SoilDataEntry() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'నేల వివరాల నమోదు' : 'Soil Data Entry',
    description: isTelugu
      ? 'మీ నేల పరీక్ష వివరాలను క్రింద నమోదు చేయండి.'
      : 'Enter your soil test details below.',
    nitrogen: isTelugu ? 'నత్రజని (N)' : 'Nitrogen (N)',
    nitrogenPlaceholder: isTelugu ? 'నత్రజని విలువను నమోదు చేయండి' : 'Enter nitrogen value',
    phosphorus: isTelugu ? 'భాస్వరం (P)' : 'Phosphorus (P)',
    phosphorusPlaceholder: isTelugu ? 'భాస్వరం విలువను నమోదు చేయండి' : 'Enter phosphorus value',
    potassium: isTelugu ? 'పొటాషియం (K)' : 'Potassium (K)',
    potassiumPlaceholder: isTelugu ? 'పొటాషియం విలువను నమోదు చేయండి' : 'Enter potassium value',
    ph: isTelugu ? 'నేల pH' : 'Soil pH',
    phPlaceholder: isTelugu ? 'నేల pH విలువను నమోదు చేయండి' : 'Enter soil pH',
    location: isTelugu ? 'వ్యవసాయ స్థలం' : 'Farm Location',
    locationPlaceholder: isTelugu ? 'వ్యవసాయ స్థలాన్ని నమోదు చేయండి' : 'Enter farm location',
    date: isTelugu ? 'నేల పరీక్ష తేదీ' : 'Soil Test Date',
    season: isTelugu ? 'పంట కాలం' : 'Season',
    selectSeason: isTelugu ? 'పంట కాలాన్ని ఎంచుకోండి' : 'Select season',
    kharif: isTelugu ? 'ఖరీఫ్' : 'Kharif',
    rabi: isTelugu ? 'రబీ' : 'Rabi',
    zaid: isTelugu ? 'జైద్' : 'Zaid',
    submit: isTelugu ? 'నేల వివరాలను సమర్పించండి' : 'Submit Soil Details',
    upload: isTelugu ? 'నేల ఆరోగ్య కార్డును అప్‌లోడ్ చేయండి' : 'Upload Soil Health Card',
    clear: isTelugu ? 'ఫారమ్‌ను క్లియర్ చేయండి' : 'Clear Form'
  };

  return (
    <div className="soil-entry">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>{t.nitrogen}</label>
        <input type="number" placeholder={t.nitrogenPlaceholder} />

        <label>{t.phosphorus}</label>
        <input type="number" placeholder={t.phosphorusPlaceholder} />

        <label>{t.potassium}</label>
        <input type="number" placeholder={t.potassiumPlaceholder} />

        <label>{t.ph}</label>
        <input type="number" step="0.1" placeholder={t.phPlaceholder} />

        <label>{t.location}</label>
        <input type="text" placeholder={t.locationPlaceholder} />

        <label>{t.date}</label>
        <input type="date" />

        <label>{t.season}</label>
        <select defaultValue="">
          <option value="" disabled>{t.selectSeason}</option>
          <option value="Kharif">{t.kharif}</option>
          <option value="Rabi">{t.rabi}</option>
          <option value="Zaid">{t.zaid}</option>
        </select>

        <div className="soil-buttons">
          <button type="submit">{t.submit}</button>
          <button type="button">{t.upload}</button>
          <button type="reset">{t.clear}</button>
        </div>
      </form>
    </div>
  );
}

export default SoilDataEntry;
