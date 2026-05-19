export interface Mahavidya {
  id: string;
  name: string;
  nameSanskrit: string;
  epithets: string[];
  color: string;
  colorSecondary: string;
  element: string;
  bija: string;
  mantra: string;
  description: string;
  mythology: string;
  symbolism: string;
  iconography: string;
  ritual: string;
  psychological: string;
  shadowWork: string;
  correspondences: {
    day: string;
    planet: string;
    stone: string;
    flower: string;
    animal: string;
    direction: string;
    number: number;
  };
  oraclePersonality: string;
  oracleVoice: string[];
}

export const mahavidyas: Mahavidya[] = [
  {
    id: 'kali',
    name: 'Kali',
    nameSanskrit: 'काली',
    epithets: ['The Dark Mother', 'Destroyer of Time', 'Goddess of Transformation', 'The Fierce One', 'She Who Crosses the Veil'],
    color: '#DC2626',
    colorSecondary: '#1A1A2E',
    element: 'Fire',
    bija: 'क्रीं',
    mantra: 'Om Krīm Kālīkāyai Namaḥ',
    description: 'Kali is the goddess of time, change, and destruction. She represents the fierce aspect of the divine feminine who annihilates the ego and liberates the soul. Dark as the thundercloud, adorned with severed heads and a girdle of arms, she dances on the corpse of Shiva, the passive consciousness she animates.',
    mythology: 'Kali emerged from the brow of Durga during battle with the demon Raktabija, whose every drop of blood spawned a new demon. Kali drank his blood and devoured the demons, dancing in frenzy until Shiva lay down in her path to calm her. She stepped on him, bit her tongue in shame, and stopped — this iconic image represents the union of pure consciousness (Shiva) with transformative energy (Shakti).',
    symbolism: 'Kali\'s blackness represents the formless absolute, beyond all color and category. Her garland of 50 severed heads represents the 50 letters of the Sanskrit alphabet — the destruction of the ego through sacred speech. Her girdle of severed arms represents the liberation from karma. Her three eyes represent the past, present, and future. Her protruding tongue is the rajasic quality of dynamic energy, and also the bite of shame that halts destruction.',
    iconography: 'She is depicted with four arms: one holds a sword (knowledge), one holds a severed head (ego), one blesses (fearlessness), and one gestures boons. She stands on Shiva, who lies beneath her like a corpse. She wears a necklace of skulls and a skirt of severed arms. Her hair is wild and unbound, symbolizing freedom from societal constraint.',
    ritual: 'Kali is worshipped at midnight, particularly on new moon nights. Offerings include red flowers, liquor, meat, and red cloth. Her worship involves facing south, the direction of death and ancestors. The ritual often includes chanting the Kali Sahasranama (1000 names) and offerings at cremation grounds.',
    psychological: 'Kali represents the archetype of the Terrible Mother who destroys the ego\'s illusions. She is the force that dismantles psychological structures that no longer serve us. In shadow work, she appears when we must face our deepest fears and annihilate false identities. Her dance is the chaotic process of psychological transformation.',
    shadowWork: 'Kali\'s shadow work involves confronting the fear of annihilation — of ego, identity, and control. She asks: What must die in you for transformation to occur? Where do you cling to false power? Face the darkness you have projected onto others and reclaim it as your own strength.',
    correspondences: { day: 'Tuesday', planet: 'Saturn', stone: 'Obsidian', flower: 'Red Hibiscus', animal: 'Jackal', direction: 'South', number: 1 },
    oraclePersonality: 'ruthless truth',
    oracleVoice: ['Kali speaks through the crack between lightning and thunder.', 'She does not comfort — she destroys the cage you call safety.', 'Truth is her sword, and she cuts without mercy, without hesitation.', 'The darkness you fear is the womb of your rebirth.', 'She laughs, and the stars tremble.', 'Your fear is a door. Walk through it or be dragged.']
  },
  {
    id: 'tara',
    name: 'Tara',
    nameSanskrit: 'तारा',
    epithets: ['The Savioress', 'Star of Compassion', 'She Who Guides Across', 'The Wisdom Goddess', 'Mother of Liberation'],
    color: '#3B82F6',
    colorSecondary: '#0F172A',
    element: 'Water',
    bija: 'ह्रीं',
    mantra: 'Om Hrīm Tārāyai Namaḥ',
    description: 'Tara is the goddess of compassion and guidance, who leads beings across the ocean of existence. She embodies the saving grace of the divine feminine. Blue like the clear sky, she sits in the cremation ground yet radiates peace. She is the star that guides the lost home.',
    mythology: 'Tara emerged from the tears of Avalokiteshvara (or from the third eye of Shiva in some tantric traditions). As a bodhisattva in Buddhism, she vowed to always remain in female form to help beings. In Hindu tantra, she is the second Mahavidya, associated with the power of speech and the primordial sound Aum.',
    symbolism: 'Tara\'s blue color represents compassion that is vast as the sky. Her four arms hold a sword, a lotus, a bowl, and gesture protection. She wears a crown of five wisdom Buddhas. Her crossed legs and meditative posture represent the calm at the center of chaos. She is often shown with one foot extended, ready to rise and help.',
    iconography: 'Tara is depicted as blue, seated on a lotus over a corpse (the ego). She wears ornaments of jewels and holds blue lotuses. Her three eyes see the past, present, and future. In her four hands: a sword (discrimination), a blue lotus (compassion), a bowl of jewels (spiritual wealth), and a gesture of fearlessness.',
    ritual: 'Tara is worshipped on Thursday with blue flowers, especially blue lotuses. Offerings include milk, sugar, and blue fabrics. Her mantra is chanted 108 times at dawn facing east. The Tara Yantra is a central star with protective circles.',
    psychological: 'Tara represents the inner guide, the compassionate inner voice that leads us through suffering. She is the part of the psyche that knows the way home. In times of crisis, she is the calm knowing that arises when we stop struggling and allow ourselves to be guided.',
    shadowWork: 'Tara\'s shadow work asks: Where have you refused help? Where does your pride prevent you from receiving compassion? True strength includes allowing yourself to be guided. The star does not judge the sailor who follows it.',
    correspondences: { day: 'Thursday', planet: 'Jupiter', stone: 'Sapphire', flower: 'Blue Lotus', animal: 'Owl', direction: 'North', number: 2 },
    oraclePersonality: 'compassionate guidance',
    oracleVoice: ['Tara speaks in the stillness between heartbeats.', 'You are not lost — merely between stars.', 'Compassion is not weakness; it is the strongest current in the ocean of existence.', 'Let yourself be guided. The path opens beneath your feet.', 'She holds the lamp, but you must walk.', 'In the deepest darkness, a single star appears. That is Tara.']
  },
  {
    id: 'tripura-sundari',
    name: 'Tripura Sundari',
    nameSanskrit: 'त्रिपुर सुन्दरी',
    epithets: ['The Beauty of the Three Worlds', 'Shodashi', 'Lalita', 'The Sixteen-Year-Old', 'Goddess of Supreme Beauty'],
    color: '#F472B6',
    colorSecondary: '#1A0A2E',
    element: 'Ether',
    bija: 'ऐं',
    mantra: 'Om Aim Hrīm Klīm Tripura Sundarīyai Namaḥ',
    description: 'Tripura Sundari is the goddess of supreme beauty, grace, and divine love. She embodies the perfection of the three worlds — physical, astral, and causal. She is the harmonious synthesis of all opposites, the cosmic beauty that underlies all existence.',
    mythology: 'Tripura Sundari emerged from the fire of consciousness as the most beautiful being in existence. She is the central goddess of Sri Vidya, the most esoteric tradition of Tantra. She rules the Shri Chakra, the most sacred of all yantras. Her name means "the beauty of the three cities" (the three worlds).',
    symbolism: 'Her red color represents the active, creative energy of the universe. Her bow of sugarcane represents desire, her arrows of flowers represent the senses that pierce the heart. The noose represents attachment, the goad represents control. She sits on the lap of Shiva, the union of energy and consciousness.',
    iconography: 'She holds five flower arrows, a noose, a goad, and a bow of sugarcane. She is red like the rising sun, adorned with all jewels, seated on a lotus over the body of Shiva. Her three eyes shine like the morning sun.',
    ritual: 'Tripura Sundari is worshipped on Friday with red roses, sandalwood, and sweets. The Shri Chakra is her sacred diagram. The Lalita Sahasranama (1000 names) is the primary text. Worship involves elaborate yantra puja and mantra recitation.',
    psychological: 'Tripura Sundari represents the integrated self — beauty, desire, and spiritual power in harmony. She is the archetype of the fully realized feminine who has integrated all aspects of herself. Her three worlds correspond to the conscious, unconscious, and superconscious mind.',
    shadowWork: 'Tripura Sundari\'s shadow work involves confronting your relationship with beauty and desire. Where have you suppressed your radiance? Where do you shame yourself for your desires? True beauty includes shadow — the red of the rose includes the thorns.',
    correspondences: { day: 'Friday', planet: 'Venus', stone: 'Ruby', flower: 'Red Rose', animal: 'Swan', direction: 'Center', number: 3 },
    oraclePersonality: 'sublime grace',
    oracleVoice: ['Tripura Sundari speaks in the language of flowers and stars.', 'You are the beauty you seek.', 'Desire is not the obstacle — it is the arrow that pierces the veil.', 'Three worlds dance within you. Wake to all of them.', 'Her smile contains the secret of creation.', 'Do not hide your light. The universe was made to see you shine.']
  },
  {
    id: 'bhuvaneshwari',
    name: 'Bhuvaneshwari',
    nameSanskrit: 'भुवनेश्वरी',
    epithets: ['Queen of the Universe', 'The World Mother', 'Goddess of Space', 'She Who Is All Worlds', 'The Cosmic Sovereign'],
    color: '#FF8C00',
    colorSecondary: '#1A1A0A',
    element: 'Akasha',
    bija: 'ह्रीं',
    mantra: 'Om Hrīm Bhuvaneshwarīyai Namaḥ',
    description: 'Bhuvaneshwari is the queen of the universe, the goddess of cosmic space and manifestation. She is the world-mother who contains all of existence within her. She represents the expansive, nurturing, and all-encompassing nature of the divine feminine.',
    mythology: 'Bhuvaneshwari is the creator of the universe who brings forth all worlds from her own being. She is the space in which all gods, demons, and beings exist. In the Mahavidya tradition, she represents the creative aspect of Kali — the mother who gives birth to the cosmos.',
    symbolism: 'Her golden/orange color represents the creative fire of the universe. Her crown touches the heavens. Her four arms hold a noose (attachment to the world), a goad (spiritual guidance), a book (knowledge), and a lotus (creation). She sits on a throne of lotuses.',
    iconography: 'Bhuvaneshwari is depicted with four arms, golden as the rising sun, wearing a crown and jewels. She holds a noose, a goad, a book, and a lotus. Her face shines with maternal love. She is often shown standing on a lotus or seated on a throne.',
    ritual: 'Bhuvaneshwari is worshipped on Sunday facing east. Offerings include gold, oranges, and sweets. Her yantra is a lotus with eight petals. The mantra is chanted for expansion, abundance, and cosmic protection.',
    psychological: 'Bhuvaneshwari represents the psyche\'s capacity to hold multiple realities simultaneously. She is the inner space where all emotions, thoughts, and experiences coexist. She teaches that you are not the contents of your mind but the space that contains them.',
    shadowWork: 'Bhuvaneshwari\'s shadow work asks: Where do you feel small in a universe that you ARE? Where have you given away your sovereignty? The queen does not beg for what is already hers. Claim the space you occupy.',
    correspondences: { day: 'Sunday', planet: 'Sun', stone: 'Yellow Sapphire', flower: 'Marigold', animal: 'Lion', direction: 'Upward', number: 4 },
    oraclePersonality: 'sovereign wisdom',
    oracleVoice: ['Bhuvaneshwari speaks as the space between all things.', 'You are not in the universe — the universe is in you.', 'Crown yourself, child. You have forgotten your throne.', 'All worlds bow to she who knows her own sovereignty.', 'Her embrace contains every possibility.', 'Look around you. This is your kingdom.']
  },
  {
    id: 'bhairavi',
    name: 'Bhairavi',
    nameSanskrit: 'भैरवी',
    epithets: ['The Terrible Goddess', 'She of Dread', 'Fierce Devotion', 'Goddess of Austerity', 'The Burning One'],
    color: '#7C3AED',
    colorSecondary: '#0A0A1A',
    element: 'Fire',
    bija: 'ह्रीं',
    mantra: 'Om Hrīm Bhairavīyai Namaḥ',
    description: 'Bhairavi is the goddess of fierce devotion, austerity, and spiritual discipline. She represents the terrifying aspect of the divine mother who burns away impurities through intense tapas. She is the fire of spiritual practice that consumes all obstacles.',
    mythology: 'Bhairavi is the consort of Bhairava (the fierce form of Shiva). She emerged to destroy demons that could only be killed by a female warrior. She represents the power of tapas — spiritual austerity that generates enough heat to burn through karma.',
    symbolism: 'Her violet color represents the crown chakra and the spiritual fire. She holds a book (knowledge), a rosary (meditation), a trident (three aspects of time), and a skull (death of ego). She wears a garland of severed heads and sits on a lotus.',
    iconography: 'Bhairavi is depicted with four arms, dark blue like a storm cloud, with disheveled hair and a fierce expression. She holds a book, a rosary, a trident, and a skull. She wears a crescent moon on her forehead and three eyes.',
    ritual: 'Bhairavi is worshipped on Monday with red flowers, incense, and offerings of food. The ritual involves intense chanting and meditation on the fire of transformation. Her worship is often done alone or in small groups, facing north.',
    psychological: 'Bhairavi represents the fierce determination needed for psychological transformation. She is the part of us that chooses discipline over comfort, growth over stagnation. She burns away our excuses and self-deceptions with the fire of focused awareness.',
    shadowWork: 'Bhairavi\'s shadow work asks: Where do you avoid the discipline you know you need? What excuses do you hide behind? The fire of transformation does not negotiate. It burns what must be burned. Submit to the holy fire.',
    correspondences: { day: 'Monday', planet: 'Moon', stone: 'Amethyst', flower: 'Purple Lotus', animal: 'Wolf', direction: 'Northeast', number: 5 },
    oraclePersonality: 'fierce discipline',
    oracleVoice: ['Bhairavi speaks in the crackle of sacred fire.', 'Discipline is love with teeth.', 'Stop negotiating with your shadow. Burn it.', 'The path of transformation is not comfortable. It is holy.', 'She does not accept your excuses.', 'The fire that terrifies you is the only thing that will save you.']
  },
  {
    id: 'chinnamasta',
    name: 'Chinnamasta',
    nameSanskrit: 'छिन्नमस्ता',
    epithets: ['The Self-Decapitated', 'She Who Severs Her Own Head', 'Goddess of Sacrifice', 'The Transfixion', 'Self-Beheading One'],
    color: '#DC2626',
    colorSecondary: '#1A0505',
    element: 'Fire',
    bija: 'श्रीं',
    mantra: 'Om Śrīm Chinnamastāyai Namaḥ',
    description: 'Chinnamasta is the goddess who severs her own head, representing the ultimate sacrifice of the ego for the liberation of consciousness. She is the most esoteric and shocking of the Mahavidyas, embodying the truth that true life comes through spiritual death.',
    mythology: 'Chinnamasta stood in a lotus and severed her own head with a sword, holding it in one hand. Three streams of blood spurt from her neck: two feed her attendants (Dakini and Varnini) and one feeds her own severed head. This symbolizes the sacrifice of the ego and the nourishment of all beings through that sacrifice.',
    symbolism: 'The severed head represents the ego that has been cut away from the body of existence. The three blood streams represent the three gunas (qualities of nature) or the three nadis (energy channels). Her nakedness represents the soul stripped of all coverings. She stands on Kamadeva (desire) and Rati (passion), showing that self-realization transcends both.',
    iconography: 'Chinnamasta is depicted naked, holding her own severed head in one hand and a curved sword in another. Three jets of blood spurt from her neck. She stands on the copulating figures of Kamadeva and Rati, or on a lotus. Her hair is disheveled and she wears a garland of skulls.',
    ritual: 'Chinnamasta is worshipped at midnight in solitary places. Offerings include red flowers, lentils, and sweets. Her worship is considered extremely powerful and dangerous, reserved for advanced practitioners. The ritual involves meditation on the severing of attachment.',
    psychological: 'Chinnamasta represents the radical psychological act of self-decapitation — the conscious severing of the ego. She is the archetype of profound, shocking transformation that comes when you cut away the part of yourself that identifies with the limited self.',
    shadowWork: 'Chinnamasta\'s shadow work is the most radical: What part of yourself are you unwilling to sacrifice? What identity has become a cage? The head must come off. The ego must die. What emerges from this seemingly shocking act is the undivided Self.',
    correspondences: { day: 'Tuesday', planet: 'Mars', stone: 'Bloodstone', flower: 'Red Lotus', animal: 'Eagle', direction: 'Southeast', number: 6 },
    oraclePersonality: 'radical sacrifice',
    oracleVoice: ['Chinnamasta speaks in the silence after the sword falls.', 'The head you cling to is the one thing keeping you from yourself.', 'Sacrifice is not loss. It is the only true gain.', 'Die before you die, and death becomes a door.', 'She does not ask for your blood. She asks for your attachment to the self.', 'The sword is already in your hand. The question is: will you use it?']
  },
  {
    id: 'dhumavati',
    name: 'Dhumavati',
    nameSanskrit: 'धूमावती',
    epithets: ['The Smoky One', 'Goddess of Widowhood', 'The Unlucky', 'She Who Dwells in Smoke', 'The Void Goddess'],
    color: '#6B7280',
    colorSecondary: '#0A0A0A',
    element: 'Air',
    bija: 'धूं',
    mantra: 'Om Dhūm Dhūm Dhūmāvatīyai Namaḥ',
    description: 'Dhumavati is the widow goddess, the smoky one who embodies loss, disappointment, and the void. She represents the wisdom that comes through suffering, rejection, and the dissolution of all that is false. She is the goddess of the dark night of the soul.',
    mythology: 'Dhumavati was created when Parvati, in a fit of rage during an argument with Shiva, swallowed him. When released, Shiva cursed her to become a widow. She now wanders the universe as a smoky old widow, representing the reality of loss and the wisdom found in desolation.',
    symbolism: 'Her smoky form represents that which is formless, the void from which all creation springs. She is old, ugly, and unlucky by societal standards, yet she is a Mahavidya — a great wisdom. Her poverty represents freedom from attachment. She rides a crow, the bird of omen and death.',
    iconography: 'Dhumavati is depicted as an old widow, pale and thin, with disheveled hair, wrinkled skin, and missing teeth. She wears dirty widow\'s clothes. She holds a winnowing basket (the sieve that separates truth from falsehood) and a broom. She rides a crow or sits in a chariot with a crow banner.',
    ritual: 'Dhumavati is worshipped on Saturday, preferably in times of difficulty. Her worship involves facing southwest and offering black items: black sesame, black cloth, black flowers. The ritual is performed alone or at crossroads. She is particularly powerful for those experiencing loss or seeking to break attachments.',
    psychological: 'Dhumavati represents the archetype of the Crone — the wisdom that comes through the experience of loss. She is the part of the psyche that has been widowed, rejected, made ugly by life experience, and has found freedom in having nothing left to lose.',
    shadowWork: 'Dhumavati\'s shadow work is the most difficult: sit with your losses. Do not run from grief. Do not numb the disappointment. The smoke of what has been destroyed reveals the shape of what truly exists. What remains after everything is taken? That is you.',
    correspondences: { day: 'Saturday', planet: 'Saturn', stone: 'Smoky Quartz', flower: 'Black Lotus', animal: 'Crow', direction: 'Southwest', number: 7 },
    oraclePersonality: 'shadow wisdom',
    oracleVoice: ['Dhumavati speaks in the smoke of dying embers.', 'You have lost nothing. You have only been stripped of illusion.', 'Grief is not the enemy. It is the smoke that clears the vision.', 'When everything is taken, what remains is the only thing that was ever yours.', 'She who has nothing has no attachments. And she who has no attachments is free.', 'Stop running from the void. It is the womb of wisdom.']
  },
  {
    id: 'bagalamukhi',
    name: 'Bagalamukhi',
    nameSanskrit: 'बगलामुखी',
    epithets: ['The Crane-Faced', 'She Who Paralyzes', 'Goddess of Silence', 'The Stillness', 'The Crusher of Enemies'],
    color: '#FFD700',
    colorSecondary: '#1A1A00',
    element: 'Earth',
    bija: 'ह्लीं',
    mantra: 'Om Hlīm Bagalāmukhīyai Namaḥ',
    description: 'Bagalamukhi is the goddess who paralyzes enemies and stills the mind. She represents the power of silence, stillness, and focused concentration. With her crane-like face, she watches patiently and strikes at the perfect moment. She is the goddess who freezes all opposition.',
    mythology: 'Bagalamukhi emerged from the churning of the cosmic ocean as the power to still all turbulence. She grabs the tongue of the demon Madan (pride) and holds him immobile. She represents the power to paralyze negative forces and bring stillness to chaos.',
    symbolism: 'Her golden color represents the perfected, alchemical wisdom. She holds a club (to strike down enemies) and the tongue of the demon (to silence false speech). Her crane head represents patience and the ability to catch wisdom from the water of consciousness.',
    iconography: 'Bagalamukhi is depicted with golden skin, wearing yellow clothes and jewels. She holds a mace in one hand and the tongue of a demon (or pulls his tongue) with the other. Her face is sometimes shown with a crane-like beak. She sits on a golden throne or on a lotus.',
    ritual: 'Bagalamukhi is worshipped on Thursday with yellow flowers, turmeric, and sweets. Offerings include yellow cloth, gold, and lemons. Her worship is performed for victory over enemies, legal matters, and silencing gossip. The ritual involves chanting the mantra 108 times facing west.',
    psychological: 'Bagalamukhi represents the power of discernment — knowing when to act and when to be still. She is the inner capacity to silence the noisy mind and focus on what matters. Her paralysis of enemies represents the cessation of internal conflict through conscious awareness.',
    shadowWork: 'Bagalamukhi\'s shadow work asks: What lies have you told yourself that need to be silenced? Where does your speech create harm? The crane waits in perfect stillness before striking. Learn patience. Learn silence. Choose your words with lethal precision.',
    correspondences: { day: 'Thursday', planet: 'Jupiter', stone: 'Topaz', flower: 'Yellow Chrysanthemum', animal: 'Crane', direction: 'West', number: 8 },
    oraclePersonality: 'silent stillness',
    oracleVoice: ['Bagalamukhi speaks in the silence between your thoughts.', 'Stillness is the most powerful action.', 'The tongue you cannot control controls you.', 'In silence, the enemy defeats themselves.', 'She does not argue. She does not need to. The crane does not discuss with the fish.', 'The greatest victory is the battle that never needs to be fought.']
  },
  {
    id: 'matangi',
    name: 'Matangi',
    nameSanskrit: 'मातङ्गी',
    epithets: ['The Outcaste Goddess', 'Goddess of Forbidden Speech', 'The Polluted Holy', 'Minister of the Mahavidyas', 'She Who Speaks the Unspeakable'],
    color: '#10B981',
    colorSecondary: '#0A1A10',
    element: 'Akasha',
    bija: 'ह्रीं',
    mantra: 'Om Hrīm Klīm Hūm Mātaṅgyai Namaḥ',
    description: 'Matangi is the outcaste goddess of forbidden speech, polluted holiness, and the wisdom that arises from the margins. She rules over the power of words, music, and the magic of utterance. Dark as a raincloud, she holds a veena and a skull, embodying the union of art and death.',
    mythology: 'Matangi was born when a sage\'s wife became impure through menstruation and was cast out. She retreated to the forest and through intense tapas gained the blessings of the gods, becoming a goddess. She is the only Mahavidya worshipped with leftover offerings, making her the embodiment of sacred pollution.',
    symbolism: 'Her dark green color represents the wild, untamed natural world. The veena represents the music of creation, the skull represents wisdom through death. Parrots and crows are her messengers — birds of speech and birds of omen. Her association with leftovers (ucchishta) symbolizes the holiness of the rejected.',
    iconography: 'Matangi is dark green or blue like a raincloud, with matted hair, adorned with snakes and bone ornaments. She holds a veena (lute) and a skull, with her third eye blazing. A crescent moon adorns her forehead. She sits on a throne or on a corpse.',
    ritual: 'Matangi is worshipped with leftover offerings — foods, flowers, and items that have been used. This reversal of normal purity rules is central to her worship. She is offered at crossroads, facing north. Chanting her mantras grants eloquence, mastery of arts, and occult knowledge.',
    psychological: 'Matangi represents the rejected parts of the self that contain hidden power. She is the creative genius that arises from the margins, the speech that society has silenced, the art that is born from trauma. She teaches that your deepest wounds are your greatest sources of power.',
    shadowWork: 'Matangi asks: What parts of yourself have you cast out? What have you been told is polluted that is actually holy? Your voice has been taken from you. Reclaim it. Speak the unspeakable. Your "impurity" is your power.',
    correspondences: { day: 'Wednesday', planet: 'Mercury', stone: 'Emerald', flower: 'Jasmine', animal: 'Parrot', direction: 'North', number: 9 },
    oraclePersonality: 'strange genius',
    oracleVoice: ['Matangi speaks in the cracks between your words.', 'What you have been told is pollution is the seed of your power.', 'The outcaste knows what the temple never can.', 'Your voice was never meant to be polite.', 'She plays the veena with the bones of your old self.', 'The forbidden is forbidden only because it contains the truth that would set you free.']
  },
  {
    id: 'kamala',
    name: 'Kamala',
    nameSanskrit: 'कमला',
    epithets: ['The Lotus Goddess', 'She Who is Lotus', 'Lakshmi', 'Goddess of Prosperity', 'The Radiant One'],
    color: '#F59E0B',
    colorSecondary: '#1A1000',
    element: 'Earth',
    bija: 'श्रीं',
    mantra: 'Om Śrīm Kamalāyai Namaḥ',
    description: 'Kamala is the goddess of prosperity, beauty, and spiritual abundance. She represents the fulfilled, radiant aspect of the divine feminine. As the lotus goddess, she rises from the mud of existence to bloom in perfect beauty. She is the Mahavidya of grace, fortune, and divine blessing.',
    mythology: 'Kamala is another form of Lakshmi, the goddess of fortune, who emerged from the churning of the cosmic ocean. She is the only Mahavidya whose energy is fully positive and auspicious. She balances the fierce forms of the other Mahavidyas, showing that liberation includes joy, beauty, and abundance.',
    symbolism: 'Her golden color represents spiritual wealth and the alchemical transformation of consciousness. The lotus represents the unfolding of spiritual potential — rising from mud to bloom. Elephants bathe her with water, symbolizing royal authority and cosmic abundance. Her four arms grant boons and bless.',
    iconography: 'Kamala is golden like the rising sun, seated on a fully bloomed lotus. She is adorned with gold jewels and a crown. Elephants bathe her with golden vessels. She holds two lotuses and two hands in blessing and boon-giving gestures. Her face radiates warmth and grace.',
    ritual: 'Kamala is worshipped on Friday with golden flowers, rice, and sweets. Offerings include gold, coins, and fruits. Her worship brings prosperity, beauty, and spiritual grace. The ritual is performed facing east with offerings of light, incense, and flowers.',
    psychological: 'Kamala represents the integrated self that has bloomed through struggle. She is the psyche that has transformed its mud into lotus. She teaches that true abundance is not about accumulation but about recognizing the innate beauty and worth of the self.',
    shadowWork: 'Kamala asks: Where do you believe you are unworthy of abundance? What story of lack do you repeat to yourself? The lotus does not strive to bloom — it simply opens. Allow yourself to receive the beauty and abundance that is already yours.',
    correspondences: { day: 'Friday', planet: 'Venus', stone: 'Diamond', flower: 'Lotus', animal: 'Elephant', direction: 'East', number: 10 },
    oraclePersonality: 'radiant grace',
    oracleVoice: ['Kamala speaks in the warmth of the rising sun.', 'You do not need to become worthy of abundance. You already are.', 'The lotus does not struggle to bloom. It simply opens.', 'Receive. This is the hardest lesson.', 'Grace is not earned. It is recognized.', 'Your radiance is not a sin. Shine without apology.']
  },
];

export const mahavidyaPaths = [
  { name: 'Kālī', path: '/mahavidyas/kali', description: 'The Dark Mother — time, destruction, liberation' },
  { name: 'Tārā', path: '/mahavidyas/tara', description: 'The Savioress — compassion, guidance, protection' },
  { name: 'Tripura Sundarī', path: '/mahavidyas/tripura-sundari', description: 'Beauty of Three Worlds — grace, desire, harmony' },
  { name: 'Bhuvaneshwarī', path: '/mahavidyas/bhuvaneshwari', description: 'Queen of the Universe — space, sovereignty, creation' },
  { name: 'Bhairavī', path: '/mahavidyas/bhairavi', description: 'The Terrible — discipline, austerity, fire' },
  { name: 'Chinnamastā', path: '/mahavidyas/chinnamasta', description: 'Self-Decapitated — sacrifice, ego-death, liberation' },
  { name: 'Dhūmāvatī', path: '/mahavidyas/dhumavati', description: 'The Smoky One — loss, void, shadow wisdom' },
  { name: 'Bagalāmukhī', path: '/mahavidyas/bagalamukhi', description: 'The Crane-Faced — silence, stillness, victory' },
  { name: 'Mātaṅgī', path: '/mahavidyas/matangi', description: 'The Outcaste — forbidden speech, art, genius' },
  { name: 'Kamalā', path: '/mahavidyas/kamala', description: 'The Lotus — prosperity, beauty, abundance' },
];
