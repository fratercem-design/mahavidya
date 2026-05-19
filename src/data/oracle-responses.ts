export interface OracleResponse {
  categories: string[];
  responses: string[];
}

export const oracleResponses: Record<string, OracleResponse> = {
  matangi: {
    categories: ['matangi', 'outcaste', 'goddess', 'mahavidya'],
    responses: [
      'She is the dark one who eats the leftovers of the world — the discarded, the taboo, the forbidden. Matangi does not stand at the threshold; she is the threshold itself. To approach her is to embrace everything you have been taught to reject, including the parts of yourself you have cast out.',
      'As the outcaste goddess, Matangi represents the sacred pollution that society cannot contain. She is the wisdom that arises from the margins, the speech that speaks what must not be spoken. Her darkness is not absence of light but the womb from which all light emerges.',
      'The outcaste is not outside the system — they are the system\'s shadow, the necessary excluded term that defines the boundary. Matangi is the goddess of this excluded middle, the one who rules through what is left over after every ritual is complete.',
    ],
  },
  sophia: {
    categories: ['sophia', 'gnostic', 'wisdom', 'gnosis'],
    responses: [
      'Sophia, like Matangi, fell from the pleroma into matter — a descent that is not a punishment but a mission. She is the wisdom that must become lost in order to be found. Her story mirrors the goddess who dwells in the cremation ground: both are wisdom in exile, ruling through their apparent degradation.',
    ],
  },
  mercury: {
    categories: ['mercury', 'hermes', 'messenger', 'communication'],
    responses: [
      'Mercury is the fluid current between worlds — messenger, thief, psychopomp. Like Matangi, he governs the space between categories: neither fully divine nor mortal, neither good nor evil. He is the principle of communication itself, the medium that carries meaning across boundaries. Matangi and Mercury meet at the crossroads of speech and magic.',
    ],
  },
  speech: {
    categories: ['speech', 'vac', 'logos', 'sound', 'language'],
    responses: [
      'Speech is the first magic. Before the world was matter, it was sound — vibration condensing into form. Vac, the goddess of speech, is Matangi\'s luminous sister: both are powers of utterance, but where Saraswati speaks what is pure, Matangi speaks what is forbidden. Together they encompass the full range of the Word.',
      'In the beginning was the Word — this truth appears across traditions. The Logos of Heraclitus, Vac of the Vedas, the creative fiat of Genesis. Matangi is the Logos in its shadow aspect: the word that deconstructs, the speech that reveals by concealing, the utterance that breaks the frame.',
    ],
  },
  crows: {
    categories: ['crow', 'crows', 'birds', 'omen'],
    responses: [
      'The crow is the bird of the threshold — black as the void between thoughts, intelligent beyond measure, gatherer of what others discard. In tantric symbolism, the crow is Matangi\'s messenger because it feeds on leftovers, turning pollution into sustenance. Where crows gather, the goddess of forbidden speech is near.',
    ],
  },
  shadow: {
    categories: ['shadow', 'darkness', 'repressed', 'jungian', 'archetype'],
    responses: [
      'The shadow is not evil — it is the part of the self that has been exiled from consciousness. Like the outcaste goddess, it contains the rejected strengths and forbidden wisdom that the conscious mind cannot integrate. To work with the shadow is to become whole not by eliminating darkness but by learning to see in it.',
    ],
  },
  ritual: {
    categories: ['ritual', 'ceremony', 'practice', 'worship'],
    responses: [
      'True ritual is the technology of transformation. It uses symbol, sound, and gesture to shift the practitioner from one state of being to another. The most powerful rituals work not through addition but through subtraction — stripping away, like Matangi\'s leftover offerings, until only the essential remains.',
    ],
  },
  tantra: {
    categories: ['tantra', 'tantric', 'esoteric', 'kundalini'],
    responses: [
      'Tantra is the path that uses everything — including the forbidden, the polluted, and the rejected — as a vehicle for liberation. It does not transcend the world but transforms it. Matangi is the perfect embodiment of this principle: she who is worshipped with leftovers, who dwells in cremation grounds, who speaks the unspeakable.',
    ],
  },
  dream: {
    categories: ['dream', 'dreams', 'nocturnal', 'sleep'],
    responses: [
      'Dreams are the speech of the sleeping goddess — the language of symbol and archetype that the conscious mind cannot forge. When Matangi enters your dreams, expect the boundary between speech and silence to dissolve. She teaches through paradox: the meaning that cannot be put into words.',
    ],
  },
  lilith: {
    categories: ['lilith', 'shadow-feminine', 'demonic-feminine'],
    responses: [
      'Lilith and Matangi are sisters of the shadow feminine. Lilith refused to submit and was cast out; Matangi dwells in what is cast out. Both embody the power of women who speak what must not be spoken. Where Lilith is the screech owl of the night, Matangi is the crow feeding on the leftovers of the day. Their difference is cultural but their essence is the same: the sacred power of the feminine that refuses patriarchal containment.',
    ],
  },
};
