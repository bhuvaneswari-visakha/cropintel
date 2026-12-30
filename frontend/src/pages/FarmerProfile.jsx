
import { useLanguage } from '../context/LanguageContext';

function FarmerProfile() {
  const { language, setLanguage } = useLanguage();
  const isTelugu = language === 'Telugu';

  const t = {
    title: isTelugu ? 'రైతు ప్రొఫైల్' : 'Farmer Profile',
    description: isTelugu
      ? 'మీ వ్యక్తిగత మరియు వ్యవసాయ వివరాలను వీక్షించండి మరియు నిర్వహించండి.'
      : 'View and manage your personal and farm information.',
    personal: isTelugu ? 'వ్యక్తిగత వివరాలు' : 'Personal Details',
    name: isTelugu ? 'పూర్తి పేరు' : 'Full Name',
    namePlaceholder: isTelugu ? 'మీ పూర్తి పేరును నమోదు చేయండి' : 'Enter your full name',
    phone: isTelugu ? 'ఫోన్ నంబర్' : 'Phone Number',
    phonePlaceholder: isTelugu ? 'మీ ఫోన్ నంబర్ నమోదు చేయండి' : 'Enter your phone number',
    role: isTelugu ? 'వినియోగదారు పాత్ర' : 'User Role',
    farmer: isTelugu ? 'రైతు' : 'Farmer',
    language: isTelugu ? 'ఇష్టమైన భాష' : 'Preferred Language',
    farm: isTelugu ? 'వ్యవసాయ స్థలం వివరాలు' : 'Farm Information',
    district: isTelugu ? 'జిల్లా' : 'District',
    districtPlaceholder: isTelugu ? 'మీ జిల్లాను నమోదు చేయండి' : 'Enter your district',
    mandal: isTelugu ? 'మండలం' : 'Mandal',
    mandalPlaceholder: isTelugu ? 'మీ మండలాన్ని నమోదు చేయండి' : 'Enter your mandal',
    village: isTelugu ? 'గ్రామం' : 'Village',
    villagePlaceholder: isTelugu ? 'మీ గ్రామాన్ని నమోదు చేయండి' : 'Enter your village',
    location: isTelugu ? 'వ్యవసాయ స్థలం' : 'Farm Location',
    locationPlaceholder: isTelugu ? 'మీ వ్యవసాయ స్థలాన్ని నమోదు చేయండి' : 'Enter your farm location',
    area: isTelugu ? 'వ్యవసాయ విస్తీర్ణం (ఎకరాలు)' : 'Farm Area (Acres)',
    areaPlaceholder: isTelugu ? 'వ్యవసాయ విస్తీర్ణాన్ని నమోదు చేయండి' : 'Enter farm area in acres',
    edit: isTelugu ? 'ప్రొఫైల్ సవరించండి' : 'Edit Profile',
    save: isTelugu ? 'మార్పులను సేవ్ చేయండి' : 'Save Changes',
    back: isTelugu ? 'డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి' : 'Back to Dashboard'
  };

  return (
    <div className="farmer-profile">
      <h1>{t.title}</h1>
      <p>{t.description}</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <h2>{t.personal}</h2>

        <div>
          <label>{t.name}</label>
          <input type="text" placeholder={t.namePlaceholder} />
        </div>

        <div>
          <label>{t.phone}</label>
          <input type="tel" placeholder={t.phonePlaceholder} />
        </div>

        <div>
          <label>{t.role}</label>
          <input type="text" value={t.farmer} readOnly />
        </div>

        <div>
          <label>{t.language}</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="English">English</option>
            <option value="Telugu">తెలుగు</option>
          </select>
        </div>

        <h2>{t.farm}</h2>

        <div>
          <label>{t.district}</label>
          <input type="text" placeholder={t.districtPlaceholder} />
        </div>

        <div>
          <label>{t.mandal}</label>
          <input type="text" placeholder={t.mandalPlaceholder} />
        </div>

        <div>
          <label>{t.village}</label>
          <input type="text" placeholder={t.villagePlaceholder} />
        </div>

        <div>
          <label>{t.location}</label>
          <input type="text" placeholder={t.locationPlaceholder} />
        </div>

        <div>
          <label>{t.area}</label>
          <input
            type="number"
            min="0"
            step="any"
            placeholder={t.areaPlaceholder}
          />
        </div>

        <div>
          <button type="button">{t.edit}</button>
          <button type="submit">{t.save}</button>
          <button
            type="button"
            onClick={() => window.history.back()}
          >
            {t.back}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FarmerProfile;
