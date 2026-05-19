export interface Mantra {
  id: string;
  text: string;
  transliteration: string;
  translation: string;
  deity: string;
  purpose: string;
  pronunciation?: string;
  tradition: string;
}

export const mantras: Mantra[] = [
  {
    id: 'matangi-bija',
    text: 'ॐ ह्रीं क्लीं हूं मातंग्यै नमः',
    transliteration: 'Om Hrim Klim Hum Matangyai Namah',
    translation: 'Salutations to Matangi, with the seed syllables of transformation, desire, and power.',
    deity: 'Matangi',
    purpose: 'General worship of Matangi for eloquence, wisdom, and occult knowledge.',
    pronunciation: 'OM HREEM KLEEM HOOM MA-TANG-YAI NA-MA-HA',
    tradition: 'Tantric',
  },
  {
    id: 'matangi-gayatri',
    text: 'ॐ मातंग्यै विद्महे महाशून्यायै धीमहि तन्नो देवी प्रचोदयात्',
    transliteration: 'Om Matangyai Vidmahe Mahashunyayai Dhimahi Tanno Devi Prachodayat',
    translation: 'Om. Let us meditate on Matangi, the goddess of the great void. May she illuminate our minds.',
    deity: 'Matangi',
    purpose: 'Meditation and wisdom invocation.',
    tradition: 'Tantric',
  },
  {
    id: 'saraswati-bija',
    text: 'ॐ ऐं सरस्वत्यै नमः',
    transliteration: 'Om Aim Saraswatyai Namah',
    translation: 'Salutations to Saraswati, with the seed syllable of knowledge.',
    deity: 'Saraswati',
    purpose: 'For knowledge, learning, and artistic skill.',
    pronunciation: 'OM AIM SA-RA-SWA-TYAI NA-MA-HA',
    tradition: 'Vedic',
  },
  {
    id: 'om-mantra',
    text: 'ॐ',
    transliteration: 'Om',
    translation: 'The primordial sound of the universe, containing all of creation.',
    deity: 'Brahman',
    purpose: 'Universal meditation mantra for union with the absolute.',
    pronunciation: 'AUM',
    tradition: 'Universal',
  },
  {
    id: 'gayatri-mantra',
    text: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
    transliteration: 'Om Bhur Bhuva Svaha Tatsavitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat',
    translation: 'Om. Earth, sky, heaven. We meditate on the divine light of the sun. May it illuminate our minds.',
    deity: 'Savitr (Sun)',
    purpose: 'Universal mantra for illumination and wisdom.',
    tradition: 'Vedic',
  },
  {
    id: 'matangi-kavach',
    text: 'ॐ ह्रीं मातंगी कवचं वक्ष्ये सर्वसिद्धिप्रदायकम्',
    transliteration: 'Om Hrim Matangi Kavacham Vakshye Sarva Siddhi Pradhayakam',
    translation: 'Om Hrim. I shall declare the armor of Matangi, which grants all powers.',
    deity: 'Matangi',
    purpose: 'Protection and empowerment.',
    tradition: 'Tantric',
  },
  {
    id: 'aim-hrim-klim',
    text: 'ऐं ह्रीं क्लीं',
    transliteration: 'Aim Hrim Klim',
    translation: 'Seed syllables of knowledge, transformation, and attraction.',
    deity: 'Matangi/Saraswati',
    purpose: 'Combined mantra for eloquence, wisdom, and influence.',
    tradition: 'Tantric',
  },
];
