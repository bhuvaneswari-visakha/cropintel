
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function SoilHealthCardUpload() {
  const [file, setFile] = useState(null);

  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'నేల ఆరోగ్య కార్డు అప్‌లోడ్' : 'Soil Health Card Upload',
    description: isTelugu
      ? 'నేల వివరాలను చూడటానికి మరియు ధృవీకరించడానికి మీ నేల ఆరోగ్య కార్డును అప్‌లోడ్ చేయండి.'
      : 'Upload your soil health card to view and verify soil details.',
    selectFile: isTelugu ? 'నేల ఆరోగ్య కార్డును ఎంచుకోండి' : 'Select Soil Health Card',
    preview: isTelugu ? 'అప్‌లోడ్ చేసిన ఫైల్ ప్రివ్యూ' : 'Uploaded File Preview',
    selected: isTelugu ? 'ఎంచుకున్న ఫైల్' : 'Selected File',
    imageAlt: isTelugu ? 'నేల ఆరోగ్య కార్డు ప్రివ్యూ' : 'Soil Health Card Preview',
    pdf: isTelugu
      ? 'PDF ఫైల్ ఎంచుకోబడింది. బ్రౌజర్‌లో ప్రివ్యూ అందుబాటులో ఉంటుంది.'
      : 'PDF file selected. Preview available in the browser.',
    details: isTelugu
      ? 'సేకరించిన నేల వివరాలు (సవరించవచ్చు)'
      : 'Extracted Soil Details (Editable)',
    nitrogen: isTelugu ? 'నత్రజని (N)' : 'Nitrogen (N)',
    nitrogenPlaceholder: isTelugu ? 'నత్రజని విలువ' : 'Nitrogen value',
    phosphorus: isTelugu ? 'భాస్వరం (P)' : 'Phosphorus (P)',
    phosphorusPlaceholder: isTelugu ? 'భాస్వరం విలువ' : 'Phosphorus value',
    potassium: isTelugu ? 'పొటాషియం (K)' : 'Potassium (K)',
    potassiumPlaceholder: isTelugu ? 'పొటాషియం విలువ' : 'Potassium value',
    ph: isTelugu ? 'నేల pH' : 'Soil pH',
    phPlaceholder: isTelugu ? 'నేల pH విలువ' : 'Soil pH value',
    confirm: isTelugu ? 'వివరాలను నిర్ధారించండి' : 'Confirm Details',
    cancel: isTelugu ? 'రద్దు చేయండి' : 'Cancel'
  };

  return (
    <div className="soil-upload">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>{t.selectFile}</label>
        <input
          type="file"
          accept=".pdf,image/*"
          onChange={(e) => setFile(e.target.files[0] || null)}
        />

        <h2>{t.preview}</h2>

        {file && (
          <div>
            <p>{t.selected}: {file.name}</p>

            {file.type.startsWith('image/') && (
              <img
                src={URL.createObjectURL(file)}
                alt={t.imageAlt}
                width="250"
              />
            )}

            {file.type === 'application/pdf' && (
              <p>{t.pdf}</p>
            )}
          </div>
        )}

        <h2>{t.details}</h2>

        <label>{t.nitrogen}</label>
        <input type="number" placeholder={t.nitrogenPlaceholder} />

        <label>{t.phosphorus}</label>
        <input type="number" placeholder={t.phosphorusPlaceholder} />

        <label>{t.potassium}</label>
        <input type="number" placeholder={t.potassiumPlaceholder} />

        <label>{t.ph}</label>
        <input type="number" step="0.1" placeholder={t.phPlaceholder} />

        <div className="soil-buttons">
          <button type="button">{t.confirm}</button>
          <button
            type="reset"
            onClick={() => setFile(null)}
          >
            {t.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}

export default SoilHealthCardUpload;
