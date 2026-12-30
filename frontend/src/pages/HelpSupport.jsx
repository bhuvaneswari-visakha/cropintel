
import { useLanguage } from '../context/LanguageContext';

function HelpSupport() {
  const { language } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'సహాయం మరియు మద్దతు' : 'Help & Support',
    description: isTelugu
      ? 'సహాయం పొందండి మరియు CropIntel మద్దతు బృందాన్ని సంప్రదించండి.'
      : 'Find help and contact the CropIntel support team.',
    faq: isTelugu ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Frequently Asked Questions',
    question1: isTelugu ? 'CropIntel లో ఎలా నమోదు చేసుకోవాలి?' : 'How do I register on CropIntel?',
    question2: isTelugu ? 'నేల వివరాలను ఎలా నమోదు చేయాలి?' : 'How do I enter soil details?',
    question3: isTelugu ? 'పంట సిఫార్సులను ఎలా పొందాలి?' : 'How can I get crop recommendations?',
    question4: isTelugu ? 'దిగుబడి అంచనాలను ఎలా చూడాలి?' : 'How can I view yield predictions?',
    howTo: isTelugu ? 'CropIntel ను ఎలా ఉపయోగించాలి' : 'How to Use CropIntel',
    guidance: isTelugu
      ? 'CropIntel అప్లికేషన్‌ను ఉపయోగించే విధానం ఇక్కడ చూపబడుతుంది.'
      : 'Guidance for using the CropIntel application will appear here.',
    contact: isTelugu ? 'మద్దతును సంప్రదించండి' : 'Contact Support',
    email: 'Email: support@cropintel.com',
    phone: isTelugu
      ? 'ఫోన్: ప్రాజెక్ట్ బృందం సంప్రదింపు నంబర్‌ను అందిస్తుంది.'
      : 'Phone: Contact number will be provided by the project team.',
    report: isTelugu ? 'సమస్యను నివేదించండి' : 'Report an Issue',
    describe: isTelugu ? 'మీ సమస్యను వివరించండి' : 'Describe Your Issue',
    placeholder: isTelugu
      ? 'మీ సమస్యను ఇక్కడ నమోదు చేయండి...'
      : 'Enter your issue here...',
    submit: isTelugu ? 'ప్రశ్నను సమర్పించండి' : 'Submit Query'
  };

  return (
    <div className="help-support">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <h2>{t.faq}</h2>
      <p>{t.question1}</p>
      <p>{t.question2}</p>
      <p>{t.question3}</p>
      <p>{t.question4}</p>

      <h2>{t.howTo}</h2>
      <p>{t.guidance}</p>

      <h2>{t.contact}</h2>
      <p>{t.email}</p>
      <p>{t.phone}</p>

      <h2>{t.report}</h2>
      <form>
        <label>{t.describe}</label>
        <textarea placeholder={t.placeholder} />

        <button type="button">{t.submit}</button>
      </form>
    </div>
  );
}

export default HelpSupport;
