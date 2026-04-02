export type Category = 'brown' | 'green' | 'moisture' | 'trash';

export interface CompostItem {
  id: string;
  name: string;
  emoji: string;
  category: Category;
  funFact?: string;
  wrongReason?: string;
}

export const ITEMS: CompostItem[] = [
  // BROWNS (Carbon)
  { id: 'b1', name: 'Dry Leaves', emoji: '🍂', category: 'brown', funFact: 'Dry leaves create air pockets that help decompose faster!' },
  { id: 'b2', name: 'Cardboard', emoji: '📦', category: 'brown', funFact: 'Torn up cardboard is a great source of carbon.' },
  { id: 'b3', name: 'Newspaper', emoji: '📰', category: 'brown', funFact: 'Newspaper ink is now soy-based and safe to compost!' },
  { id: 'b4', name: 'Straw', emoji: '🌾', category: 'brown', funFact: 'Straw keeps the compost pile fluffy and oxygenated.' },
  { id: 'b5', name: 'Wood Chips', emoji: '🪵', category: 'brown', funFact: 'Wood chips break down slowly, adding great structure.' },
  { id: 'b6', name: 'Paper Bags', emoji: '🛍️', category: 'brown', funFact: 'Shredded paper bags feed the microbes in your bin.' },
  { id: 'b7', name: 'Sawdust', emoji: '🪚', category: 'brown', funFact: 'Use sawdust sparingly so it doesn\'t mat and block water.' },
  { id: 'b8', name: 'TP Rolls', emoji: '🧻', category: 'brown', funFact: 'Toilet paper rolls are pure carbon for your compost!' },

  // GREENS (Nitrogen)
  { id: 'g1', name: 'Grass Clippings', emoji: '🌿', category: 'green', funFact: 'Grass clippings are nitrogen powerhouses!' },
  { id: 'g2', name: 'Veggie Scraps', emoji: '🥦', category: 'green', funFact: 'Kitchen scraps provide nutrients and moisture.' },
  { id: 'g3', name: 'Fruit Peels', emoji: '🍊', category: 'green', funFact: 'Fruit peels add great vitamins to the finished soil.' },
  { id: 'g4', name: 'Coffee Grounds', emoji: '☕', category: 'green', funFact: 'Coffee grounds attract earthworms — compost\'s best friends!' },
  { id: 'g5', name: 'Tea Bags', emoji: '🍵', category: 'green', funFact: 'Remove the staple before tossing tea bags in!' },
  { id: 'g6', name: 'Plant Trimmings', emoji: '✂️', category: 'green', funFact: 'Fresh trimmings heat up the pile nicely.' },
  { id: 'g7', name: 'Eggshells', emoji: '🥚', category: 'green', funFact: 'Eggshells take months to break down but add vital calcium!' },
  { id: 'g8', name: 'Seaweed', emoji: '🌊', category: 'green', funFact: 'Seaweed introduces fantastic trace minerals.' },

  // MOISTURE
  { id: 'm1', name: 'Water', emoji: '💧', category: 'moisture', funFact: 'Compost should feel like a wrung-out sponge!' },
  { id: 'm2', name: 'Rainwater', emoji: '🌧️', category: 'moisture', funFact: 'Microbes need moisture to survive and break down waste.' },

  // TRASH / NO COMPOST
  { id: 't1', name: 'Meat', emoji: '🥩', category: 'trash', wrongReason: 'Meat attracts pests and creates bad odors — keep it out!' },
  { id: 't2', name: 'Fish', emoji: '🐟', category: 'trash', wrongReason: 'Fish bones and scraps will attract rodents to your bin.' },
  { id: 't3', name: 'Cheese', emoji: '🧀', category: 'trash', wrongReason: 'Dairy products go rancid and attract unwanted critters.' },
  { id: 't4', name: 'Pet Waste', emoji: '💩', category: 'trash', wrongReason: 'Carnivore pet waste contains dangerous pathogens.' },
  { id: 't5', name: 'Diseased Plant', emoji: '🌱', category: 'trash', wrongReason: 'Home compost rarely gets hot enough to kill plant diseases.' },
  { id: 't6', name: 'Coal Ash', emoji: '🪨', category: 'trash', wrongReason: 'Coal ash contains sulfur and iron amounts high enough to damage plants.' },
  { id: 't7', name: 'Plastic Bag', emoji: '🛍️', category: 'trash', wrongReason: 'Plastic will never break down in your compost.' },
  { id: 't8', name: 'Glass', emoji: '🍶', category: 'trash', wrongReason: 'Glass belongs in the recycling bin, not the compost!' },
  { id: 't9', name: 'Metal Can', emoji: '🥫', category: 'trash', wrongReason: 'Metals should be recycled, they don\'t decompose into soil.' },
  { id: 't10', name: 'Oily Food', emoji: '🍔', category: 'trash', wrongReason: 'Oils coat organic matter and suffocate the good microbes.' },
];

export function shuffleItems(array: CompostItem[], count: number): CompostItem[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Generate level-specific pools
export function generateLevelPool(level: 1 | 2 | 3): CompostItem[] {
  if (level === 1) {
    // Mix of everything (15 items)
    const good = ITEMS.filter(i => i.category !== 'trash');
    const bad = ITEMS.filter(i => i.category === 'trash');
    return shuffleItems([...shuffleItems(good, 10), ...shuffleItems(bad, 5)], 15);
  } else if (level === 2) {
    // Only compostable items, no trash! (12 items)
    const good = ITEMS.filter(i => i.category !== 'trash');
    return shuffleItems(good, 12);
  } else {
    // The ultimate mix (15 items)
    return shuffleItems(ITEMS, 15);
  }
}
