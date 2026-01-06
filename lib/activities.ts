import { Activity } from './types';

export const activities: Activity[] = [
  {
    id: 'pyramids-giza-tour',
    name: 'Pyramids of Giza Tour',
    description: 'Embark on an unforgettable journey to one of the Seven Wonders of the Ancient World. Our expert Egyptologist guide will lead you through the magnificent Pyramids of Giza, including the Great Pyramid of Khufu, the Pyramid of Khafre, and the Pyramid of Menkaure. Marvel at the enigmatic Sphinx and learn about the fascinating history and mysteries that surround these ancient monuments. This tour includes a visit to the Valley Temple and panoramic viewpoints for stunning photo opportunities.',
    shortDescription: 'Explore the magnificent Pyramids of Giza with an expert Egyptologist guide.',
    price: 75,
    currency: 'USD',
    duration: '4 hours',
    durationHours: 4,
    location: 'Giza, Cairo',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
    highlights: [
      'Visit the Great Pyramid of Khufu',
      'See the Sphinx up close',
      'Panoramic photo opportunities',
      'Expert Egyptologist guide',
      'Valley Temple visit'
    ],
    included: [
      'Hotel pickup and drop-off',
      'Air-conditioned vehicle',
      'Professional Egyptologist guide',
      'Entrance fees',
      'Bottled water'
    ],
    notIncluded: [
      'Gratuities',
      'Camel rides (optional)',
      'Inside pyramid entry (optional upgrade)'
    ],
    category: 'tour',
    rating: 4.9,
    reviewCount: 2847,
    maxGroupSize: 15,
    difficulty: 'easy'
  },
  {
    id: 'nile-river-cruise',
    name: 'Luxury Nile River Cruise',
    description: 'Experience the magic of the Nile on our luxury dinner cruise. Sail along the legendary river as the sun sets over Cairo, enjoying a gourmet Egyptian dinner accompanied by traditional music and a mesmerizing belly dance performance. Watch the city lights sparkle along the riverbanks while indulging in authentic cuisine. This romantic evening cruise is perfect for couples and travelers seeking an unforgettable cultural experience.',
    shortDescription: 'Sail the legendary Nile with dinner, music, and belly dance performance.',
    price: 120,
    currency: 'USD',
    duration: '3 hours',
    durationHours: 3,
    location: 'Cairo, Nile River',
    image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
    highlights: [
      'Sunset views over Cairo',
      'Gourmet Egyptian dinner',
      'Live traditional music',
      'Belly dance performance',
      'Panoramic river views'
    ],
    included: [
      'Hotel pickup and drop-off',
      'Welcome drink',
      'Full dinner buffet',
      'Entertainment show',
      'Air-conditioned boat'
    ],
    notIncluded: [
      'Alcoholic beverages',
      'Gratuities',
      'Personal expenses'
    ],
    category: 'cruise',
    rating: 4.7,
    reviewCount: 1523,
    maxGroupSize: 50,
    difficulty: 'easy'
  },
  {
    id: 'luxor-temple-visit',
    name: 'Luxor Temple & Valley of Kings',
    description: 'Journey to the ancient city of Thebes, modern-day Luxor, and discover the treasures of ancient Egypt. Visit the awe-inspiring Luxor Temple, walk through the Valley of the Kings where Tutankhamun was buried, and explore the magnificent Temple of Hatshepsut. Our knowledgeable guide will bring these ancient sites to life with stories of pharaohs, gods, and the daily life of ancient Egyptians.',
    shortDescription: 'Discover ancient Thebes, the Valley of Kings, and magnificent temples.',
    price: 95,
    currency: 'USD',
    duration: '5 hours',
    durationHours: 5,
    location: 'Luxor',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
    highlights: [
      'Valley of the Kings exploration',
      'Luxor Temple visit',
      'Temple of Hatshepsut',
      'Colossi of Memnon',
      'Expert Egyptologist guide'
    ],
    included: [
      'Entrance fees to all sites',
      'Licensed Egyptologist guide',
      'Air-conditioned transport',
      'Lunch at local restaurant',
      'Bottled water'
    ],
    notIncluded: [
      'Flights to/from Luxor',
      'Gratuities',
      'Photography fees inside tombs'
    ],
    category: 'tour',
    rating: 4.8,
    reviewCount: 1891,
    maxGroupSize: 12,
    difficulty: 'moderate'
  },
  {
    id: 'red-sea-diving',
    name: 'Red Sea Diving Adventure',
    description: 'Dive into the crystal-clear waters of the Red Sea and discover one of the world\'s most spectacular underwater ecosystems. Whether you\'re a certified diver or a beginner, our professional instructors will guide you through vibrant coral reefs teeming with tropical fish, sea turtles, and colorful marine life. Experience the thrill of exploring underwater shipwrecks and swimming alongside dolphins in their natural habitat.',
    shortDescription: 'Explore vibrant coral reefs and marine life in crystal-clear waters.',
    price: 150,
    currency: 'USD',
    duration: '6 hours',
    durationHours: 6,
    location: 'Hurghada, Red Sea',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    highlights: [
      'Two guided dives',
      'Coral reef exploration',
      'Marine life encounters',
      'Professional PADI instructors',
      'Underwater photography'
    ],
    included: [
      'All diving equipment',
      'Two guided dives',
      'Boat trip',
      'Lunch and refreshments',
      'Insurance'
    ],
    notIncluded: [
      'Hotel transfers',
      'Gratuities',
      'Personal expenses',
      'Underwater camera rental'
    ],
    category: 'diving',
    rating: 4.9,
    reviewCount: 967,
    maxGroupSize: 8,
    difficulty: 'moderate'
  },
  {
    id: 'cairo-food-tour',
    name: 'Cairo Street Food Tour',
    description: 'Tantalize your taste buds on a culinary journey through Cairo\'s vibrant food scene. Our local food expert will guide you through bustling markets and hidden gems, introducing you to authentic Egyptian dishes you won\'t find in tourist restaurants. Sample koshari, falafel, shawarma, fresh-baked bread, and traditional Egyptian sweets while learning about the history and culture behind each dish.',
    shortDescription: 'Taste authentic Egyptian cuisine on a guided culinary adventure.',
    price: 45,
    currency: 'USD',
    duration: '3 hours',
    durationHours: 3,
    location: 'Downtown Cairo',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80',
    highlights: [
      '10+ food tastings',
      'Local market visits',
      'Traditional tea ceremony',
      'Hidden food gems',
      'Cultural insights'
    ],
    included: [
      'All food tastings',
      'Local expert guide',
      'Traditional beverages',
      'Market visits',
      'Recipe cards'
    ],
    notIncluded: [
      'Hotel pickup',
      'Gratuities',
      'Additional food purchases'
    ],
    category: 'food',
    rating: 4.8,
    reviewCount: 734,
    maxGroupSize: 10,
    difficulty: 'easy'
  },
  {
    id: 'desert-safari-adventure',
    name: 'Sahara Desert Safari Adventure',
    description: 'Experience the thrill of the Sahara Desert on this full-day adventure. Race across golden sand dunes in a 4x4 vehicle, ride a camel like the ancient traders, and explore the otherworldly White Desert with its surreal chalk formations. As the sun sets, enjoy a traditional Bedouin dinner under the stars and learn about desert survival from local guides. This is an adventure you\'ll never forget.',
    shortDescription: 'Race across dunes, ride camels, and dine under the stars.',
    price: 180,
    currency: 'USD',
    duration: '8 hours',
    durationHours: 8,
    location: 'Western Desert',
    image: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=800&q=80',
    highlights: [
      '4x4 dune bashing',
      'Camel riding experience',
      'White Desert exploration',
      'Bedouin dinner',
      'Stargazing'
    ],
    included: [
      'Hotel pickup and drop-off',
      '4x4 vehicle with driver',
      'Camel ride',
      'Bedouin dinner',
      'Professional guide'
    ],
    notIncluded: [
      'Gratuities',
      'Travel insurance',
      'Personal expenses',
      'Sleeping bag rental for overnight'
    ],
    category: 'adventure',
    rating: 4.9,
    reviewCount: 1245,
    maxGroupSize: 6,
    difficulty: 'moderate'
  }
];

export function getActivityById(id: string): Activity | undefined {
  return activities.find(activity => activity.id === id);
}

export function getActivitiesByCategory(category: Activity['category']): Activity[] {
  return activities.filter(activity => activity.category === category);
}
