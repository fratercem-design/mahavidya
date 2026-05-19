export type Rarity = 'Common' | 'Rare' | 'Sacred' | 'Divine' | 'Forbidden' | 'Transcendent';

export interface Card {
  id: string;
  name: string;
  goddess: string;
  type: 'goddess' | 'yantra' | 'mantra' | 'symbol' | 'ritual' | 'weapon' | 'archetype' | 'shadow';
  rarity: Rarity;
  description: string;
  lore: string;
  power: string;
  color: string;
  image: string; // placeholder description
  owned: boolean;
  evolved: boolean;
}

const rarityColors: Record<Rarity, string> = {
  Common: '#9CA3AF',
  Rare: '#3B82F6',
  Sacred: '#10B981',
  Divine: '#FFD700',
  Forbidden: '#DC2626',
  Transcendent: '#8B5CF6',
};

export { rarityColors };

export const allCards: Card[] = [
  // KALI
  { id: 'kali-1', name: 'Kālī the Dark Mother', goddess: 'Kali', type: 'goddess', rarity: 'Divine', description: 'The primordial force of time and transformation.', lore: 'Kali emerged from Durga\'s brow to defeat Raktabija, whose blood spawned endless demons.', power: 'Annihilates ego, liberates consciousness', color: '#DC2626', image: 'Kali standing on Shiva, four arms, garland of skulls', owned: true, evolved: false },
  { id: 'kali-2', name: 'Kali\'s Sword', goddess: 'Kali', type: 'weapon', rarity: 'Rare', description: 'The sword of knowledge that cuts through illusion.', lore: 'This khadga represents discriminative wisdom that severs attachment.', power: 'Cuts through falsehood', color: '#DC2626', image: 'Curved sword with skull hilt', owned: false, evolved: false },
  { id: 'kali-3', name: 'Kali Yantra', goddess: 'Kali', type: 'yantra', rarity: 'Sacred', description: 'The geometric form of time\'s goddess.', lore: 'Kali\'s yantra is a circle of protection with triangles pointing downward.', power: 'Protection and transformation', color: '#DC2626', image: 'Concentric circles with downward triangles', owned: false, evolved: false },

  // TARA
  { id: 'tara-1', name: 'Tārā the Savioress', goddess: 'Tara', type: 'goddess', rarity: 'Divine', description: 'The star that guides across the ocean of existence.', lore: 'Tara emerged from the tears of Avalokiteshvara as compassion manifested.', power: 'Guides through suffering', color: '#3B82F6', image: 'Blue goddess seated on lotus, extended foot', owned: false, evolved: false },
  { id: 'tara-2', name: 'Tara\'s Blue Lotus', goddess: 'Tara', type: 'symbol', rarity: 'Common', description: 'The flower of compassion that blooms in darkness.', lore: 'The blue lotus represents the rare beauty of wisdom.', power: 'Radiates compassion', color: '#3B82F6', image: 'Blue lotus with glowing petals', owned: false, evolved: false },

  // TRIPURA SUNDARI
  { id: 'tripura-1', name: 'Tripura Sundarī', goddess: 'Tripura Sundari', type: 'goddess', rarity: 'Transcendent', description: 'The beauty that pervades all three worlds.', lore: 'She emerged from the cosmic fire as the most beautiful being in existence.', power: 'Unites desire and liberation', color: '#F472B6', image: 'Red goddess with sugarcane bow and flower arrows', owned: false, evolved: false },
  { id: 'tripura-2', name: 'Shri Chakra', goddess: 'Tripura Sundari', type: 'yantra', rarity: 'Divine', description: 'The most sacred of all yantras, her geometric body.', lore: 'The Shri Chakra contains nine interlocking triangles representing the cosmos.', power: 'Allows access to cosmic consciousness', color: '#F472B6', image: 'Nine triangles around central point', owned: false, evolved: false },

  // BHUVANESHWARI
  { id: 'bhuvaneshwari-1', name: 'Bhuvaneshwarī', goddess: 'Bhuvaneshwari', type: 'goddess', rarity: 'Sacred', description: 'The queen who is the space of all worlds.', lore: 'She creates the universe from her own being, containing all within her.', power: 'Expands consciousness to cosmic scale', color: '#FF8C00', image: 'Golden goddess with crown touching heavens', owned: false, evolved: false },

  // BHAIRAVI
  { id: 'bhairavi-1', name: 'Bhairavī', goddess: 'Bhairavi', type: 'goddess', rarity: 'Rare', description: 'The terrible fire of spiritual discipline.', lore: 'She is the power of tapas that burns through karma.', power: 'Burns away all obstacles', color: '#7C3AED', image: 'Fierce violet goddess with trident', owned: false, evolved: false },

  // CHINNAMASTA
  { id: 'chinnamasta-1', name: 'Chinnamastā', goddess: 'Chinnamasta', type: 'goddess', rarity: 'Forbidden', description: 'She who severs her own head to feed the world.', lore: 'The most radical goddess — ego-death as the supreme offering.', power: 'Complete ego dissolution', color: '#DC2626', image: 'Self-decapitated goddess with three blood streams', owned: false, evolved: false },
  { id: 'chinnamasta-2', name: 'Self-Severance', goddess: 'Chinnamasta', type: 'shadow', rarity: 'Transcendent', description: 'The ultimate shadow card — the death of identity.', lore: 'Only those ready for radical transformation can receive this card.', power: 'Total liberation from self-concept', color: '#DC2626', image: 'Severed head with three blood streams', owned: false, evolved: false },

  // DHUMAVATI
  { id: 'dhumavati-1', name: 'Dhūmāvatī', goddess: 'Dhumavati', type: 'goddess', rarity: 'Sacred', description: 'The smoky widow who dwells in loss.', lore: 'She swallowed Shiva in rage and was cursed to widowhood.', power: 'Wisdom through loss', color: '#6B7280', image: 'Old widow riding a crow through smoke', owned: false, evolved: false },
  { id: 'dhumavati-2', name: 'The Void', goddess: 'Dhumavati', type: 'shadow', rarity: 'Forbidden', description: 'The darkness that precedes all creation.', lore: 'From the void of loss, the deepest wisdom emerges.', power: 'Reveals truth through absence', color: '#6B7280', image: 'Smoky void with single crow silhouette', owned: false, evolved: false },

  // BAGALAMUKHI
  { id: 'bagalamukhi-1', name: 'Bagalāmukhī', goddess: 'Bagalamukhi', type: 'goddess', rarity: 'Sacred', description: 'The crane-faced goddess who paralyzes enemies.', lore: 'She grabs the tongue of the demon Madan, silencing pride.', power: 'Stillness and victory', color: '#FFD700', image: 'Golden crane-faced goddess holding a tongue', owned: false, evolved: false },

  // MATANGI
  { id: 'matangi-1', name: 'Mātaṅgī', goddess: 'Matangi', type: 'goddess', rarity: 'Sacred', description: 'The outcaste goddess of forbidden speech.', lore: 'She was cast out as impure and returned as a goddess of supreme wisdom.', power: 'Mastery of speech and art', color: '#10B981', image: 'Dark green goddess with veena and skull', owned: true, evolved: false },
  { id: 'matangi-2', name: 'Matangi\'s Veena', goddess: 'Matangi', type: 'symbol', rarity: 'Rare', description: 'The lute of forbidden music.', lore: 'Her veena plays the songs that cannot be spoken.', power: 'Unlocks creative genius', color: '#10B981', image: 'Veena with snake vines', owned: false, evolved: false },

  // KAMALA
  { id: 'kamala-1', name: 'Kamalā', goddess: 'Kamala', type: 'goddess', rarity: 'Divine', description: 'The lotus goddess of abundant grace.', lore: 'She rose from the churning of the cosmic ocean as beauty itself.', power: 'Bestows prosperity and grace', color: '#F59E0B', image: 'Golden goddess bathed by elephants', owned: false, evolved: false },
  { id: 'kamala-2', name: 'The Lotus', goddess: 'Kamala', type: 'symbol', rarity: 'Common', description: 'The flower that blooms from mud.', lore: 'The lotus symbolizes the soul rising through darkness to light.', power: 'Reminds of innate beauty', color: '#F59E0B', image: 'Golden lotus blooming', owned: false, evolved: false },
];

export const rarityTiers: Rarity[] = ['Common', 'Rare', 'Sacred', 'Divine', 'Forbidden', 'Transcendent'];
