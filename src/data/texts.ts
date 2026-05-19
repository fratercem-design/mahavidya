export interface Passage {
  id: string;
  text: string;
  chapter?: string;
  verse?: string;
  commentary?: {
    literal?: string;
    scholarly?: string;
    occult?: string;
    symbolic?: string;
    ritual?: string;
    psychological?: string;
  };
}

export interface SacredText {
  id: string;
  title: string;
  source: string;
  tradition: string;
  century?: string;
  region?: string;
  description: string;
  tags: string[];
  passages: Passage[];
}

export const sacredTexts: SacredText[] = [
  {
    id: 'ucchishta-matangi-tantra',
    title: 'Ucchishta Matangi Tantra',
    source: 'Tantra',
    tradition: 'Hindu Tantric',
    century: '10th-12th',
    region: 'Kashmir/Bengal',
    description: 'Primary tantric text dedicated to Matangi, the outcaste goddess of forbidden speech and polluted holiness.',
    tags: ['matangi', 'tantra', 'forbidden-speech', 'outcaste', 'mahavidya'],
    passages: [
      {
        id: 'umt-1-1',
        text: 'Now I shall proclaim the supreme knowledge of Matangi, the goddess who dwells on the cremation ground, whose form is the essence of speech, who is worshipped with leftover offerings.',
        chapter: '1',
        commentary: {
          literal: 'The text begins with a traditional declaration of intent to reveal esoteric knowledge.',
          scholarly: 'This opening follows the standard tantric pattern of revealing secret knowledge. Matangi is uniquely associated with leftovers (ucchishta), which are normally polluting in Hindu ritual.',
          occult: 'Leftover offerings represent that which has been consumed and rejected by society — the liminal, the discarded, the taboo. She is the goddess of the threshold between pure and impure.',
          symbolic: 'The cremation ground is the ultimate symbol of transcendence through death. She who dwells there rules the passage between worlds.',
          ritual: 'Worship of Matangi traditionally uses leftover flowers and foods, reversing normal ritual purity rules.',
          psychological: 'Matangi represents the shadow aspects of the psyche that society deems unacceptable. To approach her is to integrate the repressed.',
        },
      },
      {
        id: 'umt-1-2',
        text: 'She is dark as a rain cloud, with matted hair, adorned with snakes and ornaments of bone. She holds a veena and a skull, and her third eye blazes with wisdom.',
        chapter: '1',
        commentary: {
          literal: 'A standard dhyana (meditation) verse describing Matangi\'s form.',
          scholarly: 'The iconography combines attributes of Saraswati (veena) with Kali (skull, snakes), showing her dual nature.',
          occult: 'The veena represents the music of creation; the skull represents wisdom through death. Together they show that ultimate knowledge comes from embracing both creation and destruction.',
          symbolic: 'Snakes are symbols of kundalini energy. The third eye is divine wisdom. Her dark color represents the infinite, formless reality.',
          ritual: 'Meditation on this form is used for attaining eloquence, occult knowledge, and mastery of forbidden arts.',
          psychological: 'The integration of creative (veena) and destructive (skull) symbolism represents the unified psyche that has integrated its shadow.',
        },
      },
    ],
  },
  {
    id: 'devi-mahatmya',
    title: 'Devi Mahatmya (Excerpts)',
    source: 'Purana',
    tradition: 'Hindu Shakta',
    century: '5th-6th',
    region: 'India',
    description: 'The glorification of the Goddess, a foundational Shakta text describing the divine feminine in her many forms.',
    tags: ['devi', 'goddess', 'shakta', 'durga', 'mahatmya'],
    passages: [
      {
        id: 'dm-1-1',
        text: 'She is the energy that pervades all existence. By her power, the universe is sustained. She is both the manifest and the unmanifest, the supreme wisdom and the great illusion.',
        chapter: '1',
        commentary: {
          literal: 'An invocation of the Goddess as cosmic energy.',
          scholarly: 'This passage establishes the panentheistic nature of the Goddess in Shakta philosophy.',
          occult: 'She is the animating force behind all phenomena — the current that moves through the circuit of existence.',
          symbolic: 'Manifest and unmanifest represent the two poles of existence: form and formlessness, knowledge and mystery.',
          ritual: 'This verse is chanted to invoke the Goddess\'s presence before ritual work.',
          psychological: 'The feminine as cosmic energy represents the unconscious forces that drive consciousness itself.',
        },
      },
    ],
  },
  {
    id: 'lalita-sahasranama',
    title: 'Lalita Sahasranama (Selected Verses)',
    source: 'Tantra',
    tradition: 'Hindu Shakta',
    century: '9th-11th',
    region: 'South India',
    description: 'The thousand names of the Goddess Lalita, a central text of Sri Vidya tantra containing encoded esoteric knowledge.',
    tags: ['lalita', 'sri-vidya', 'thousand-names', 'goddess', 'mantra'],
    passages: [
      {
        id: 'ls-1',
        text: 'She who is worshipped by Matanga, she whose form is the essence of speech, she who grants all desires — salutations to the beloved of Matanga.',
        chapter: '1',
        commentary: {
          occult: 'Matanga is both a sage and a form of Matangi. This name encodes the relationship between Lalita and Matangi within the Mahavidya system.',
          symbolic: 'The goddess of speech serves the Supreme Goddess, showing that even forbidden knowledge is part of the whole.',
        },
      },
    ],
  },
  {
    id: 'rig-veda',
    title: 'Rig Veda (Selected Hymns)',
    source: 'Veda',
    tradition: 'Hindu Vedic',
    century: '1500-1200 BCE',
    region: 'Northwest India',
    description: 'The oldest known Vedic text, containing hymns to various deities including Vac (speech).',
    tags: ['veda', 'vac', 'speech', 'hymns', 'ancient'],
    passages: [
      {
        id: 'rv-10-125',
        text: 'I am the Queen, the gatherer of treasures, most thoughtful, first of those who merit worship. Thus the gods have established me in many places with many homes to enter and abide in.',
        chapter: '10',
        verse: '125',
        commentary: {
          literal: 'The Devi Sukta — the Goddess speaks as the supreme reality.',
          scholarly: 'This hymn is a rare instance of the Goddess speaking in first person as the ultimate reality.',
          occult: 'This is the voice of Vac (speech) herself, declaring her primacy over the cosmos.',
          symbolic: 'The Queen who gathers treasures is the power of speech to accumulate wisdom.',
          psychological: 'This represents the voice of the unconscious declaring its sovereignty over conscious thought.',
        },
      },
    ],
  },
  {
    id: 'soundarya-lahari',
    title: 'Soundarya Lahari (Wave of Beauty)',
    source: 'Tantra',
    tradition: 'Hindu Shakta',
    century: '8th',
    region: 'South India',
    description: 'A collection of verses praising the beauty of the Goddess, attributed to Shankara, rich in tantric symbolism and Sri Vidya esoterica.',
    tags: ['soundarya', 'shankara', 'goddess', 'beauty', 'tantra', 'sri-vidya'],
    passages: [
      {
        id: 'sl-1',
        text: 'Shiva united with Shakti becomes able to create. Without Shakti, he cannot even stir. She is the power behind every god, the energy of the universe.',
        chapter: '1',
      },
    ],
  },
  {
    id: 'kularnava-tantra',
    title: 'Kularnava Tantra (Excerpts)',
    source: 'Tantra',
    tradition: 'Hindu Tantric',
    century: '11th-12th',
    region: 'Kashmir',
    description: 'A major tantric text of the Kaula tradition, discussing ritual, philosophy, and the nature of the tantric path.',
    tags: ['kaula', 'tantra', 'ritual', 'tradition', 'kula'],
    passages: [
      {
        id: 'kt-1',
        text: 'The supreme state is attained through the union of kula and akula. The purified mind, freed from duality, realizes the oneness of all existence.',
        chapter: '2',
      },
    ],
  },
  {
    id: 'vijnana-bhairava',
    title: 'Vijnana Bhairava Tantra',
    source: 'Tantra',
    tradition: 'Hindu Tantric',
    century: '8th',
    region: 'Kashmir',
    description: 'A key text of Kashmir Shaivism presenting 112 meditation techniques for realizing ultimate reality.',
    tags: ['kashmir-shaivism', 'bhairava', 'meditation', 'consciousness', 'tantra'],
    passages: [
      {
        id: 'vb-1',
        text: 'O goddess, with mind totally withdrawn from external objects, one should meditate on the void. Then, in an instant, the supreme reality manifests.',
        chapter: '1',
      },
    ],
  },
  {
    id: 'mahanirvana-tantra',
    title: 'Mahanirvana Tantra (Excerpts)',
    source: 'Tantra',
    tradition: 'Hindu Tantric',
    century: '18th',
    region: 'Bengal',
    description: 'A comprehensive tantric text dealing with cosmology, ritual, social law, and spiritual practice.',
    tags: ['tantra', 'ritual', 'cosmology', 'practice'],
    passages: [
      {
        id: 'mt-1',
        text: 'Know that the entire universe is pervaded by the divine feminine. She is in all forms, all names, all elements. There is nothing that exists without her.',
        chapter: '4',
      },
    ],
  },
  {
    id: 'bhagavad-gita',
    title: 'Bhagavad Gita (Excerpts)',
    source: 'Epic',
    tradition: 'Hindu',
    century: '2nd',
    region: 'India',
    description: 'The dialogue between Krishna and Arjuna on dharma, yoga, and liberation.',
    tags: ['gita', 'krishna', 'dharma', 'yoga', 'vedanta'],
    passages: [
      {
        id: 'bg-4-7',
        text: 'Whenever there is a decline in righteousness and a rise of unrighteousness, I manifest myself. For the protection of the good and the destruction of evil, I establish the age of truth.',
        chapter: '4',
        verse: '7-8',
      },
      {
        id: 'bg-10-34',
        text: 'Among words, I am the single syllable Aum. Among offerings, I am the silent chant. Among immovable things, I am the Himalaya.',
        chapter: '10',
        verse: '34',
        commentary: {
          occult: 'The syllable Aum contains all of creation within it. As the essence of speech, this connects to Matangi\'s domain.',
          symbolic: 'The silent chant represents the speech beyond speech — the Logos that precedes all utterance.',
        },
      },
    ],
  },
];

export const traditions = ['All', 'Hindu Tantric', 'Hindu Shakta', 'Hindu Vedic', 'Tantra', 'Purana', 'Epic', 'Hermetic', 'Kabbalah', 'Comparative Esoterica'] as const;
