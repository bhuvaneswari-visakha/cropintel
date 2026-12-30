
import { useLanguage } from '../context/LanguageContext';

function AIFarmingAssistant() {
  const { language, setLanguage } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'AI వ్యవసాయ సహాయకుడు' : 'AI Farming Assistant',
    description: isTelugu
      ? 'తెలుగు లేదా ఆంగ్లంలో వ్యవసాయానికి సంబంధించిన ప్రశ్నలను అడగండి.'
      : 'Ask farming-related questions in English or Telugu.',
    selectLanguage: isTelugu ? 'భాషను ఎంచుకోండి' : 'Select Language',
    chat: isTelugu ? 'చాట్ సహాయకుడు' : 'Chat Assistant',
    conversation: isTelugu
      ? 'మీ వ్యవసాయ సంభాషణ ఇక్కడ కనిపిస్తుంది.'
      : 'Your farming conversation will appear here.',
    questionPlaceholder: isTelugu
      ? 'మీ వ్యవసాయ ప్రశ్నను టైప్ చేయండి...'
      : 'Type your farming question...',
    send: isTelugu ? 'సందేశాన్ని పంపండి' : 'Send Message',
    voice: isTelugu ? 'వాయిస్ సహాయకుడు' : 'Voice Assistant',
    startVoice: isTelugu ? 'వాయిస్ ఇన్‌పుట్ ప్రారంభించండి' : 'Start Voice Input',
    playAudio: isTelugu ? 'ఆడియో సమాధానాన్ని వినండి' : 'Play Audio Response',
    quickQuestions: isTelugu ? 'త్వరిత ప్రశ్నలు' : 'Quick Questions',
    question1: isTelugu
      ? 'నేల ఆరోగ్యాన్ని ఎలా మెరుగుపరచగలను?'
      : 'How can I improve soil health?',
    question2: isTelugu
      ? 'ఈ పంట కాలానికి ఏ పంట అనుకూలంగా ఉంటుంది?'
      : 'Which crop is suitable for this season?',
    question3: isTelugu
      ? 'నా పంటకు ఎంత నీరు అవసరం?'
      : 'How much water does my crop need?'
  };

  return (
    <div className="ai-farming-assistant">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <label>{t.selectLanguage}</label>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="English">English</option>
        <option value="Telugu">తెలుగు</option>
      </select>

      <h2>{t.chat}</h2>

      <div className="chat-area">
        <p>{t.conversation}</p>
      </div>

      <input
        type="text"
        placeholder={t.questionPlaceholder}
      />

      <button type="button">{t.send}</button>

      <h2>{t.voice}</h2>
      <button type="button">{t.startVoice}</button>
      <button type="button">{t.playAudio}</button>

      <h2>{t.quickQuestions}</h2>
      <p>{t.question1}</p>
      <p>{t.question2}</p>
      <p>{t.question3}</p>
    </div>
  );
}

export default AIFarmingAssistant;
