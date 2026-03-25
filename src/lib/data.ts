export interface Product {
  id: string;
  name: string;
  collection: string;
  price: number;
  category: string;
  chip?: string;
  description: string;
  material: string;
  care: string;
  image: string;
  imageAlt: string;
  editorial: string;
}

export const products: Product[] = [
  {
    id: 'um-001',
    name: 'The Obsidian Coat',
    collection: 'Void Collection',
    price: 2850,
    category: 'Outerwear',
    chip: 'Limited Edition',
    description:
      'A structured masterwork in double-faced cashmere. The Obsidian Coat redefines the silhouette with a precise dropped shoulder and an architectural single-button closure. It is not a coat — it is an argument.',
    material: '100% Double-faced Cashmere',
    care: 'Dry clean only. Store on a wide-shouldered hanger.',
    image: '/assets/editorial/phantom_hero.png',
    imageAlt: 'The Obsidian Coat — full length editorial',
    editorial: '"The coat is the architecture of the body." Photographed in the raw light of dawn.',
  },
  {
    id: 'um-002',
    name: 'Phantom Draped Dress',
    collection: 'Void Collection',
    price: 1680,
    category: 'Dresses',
    chip: 'New Arrival',
    description:
      'Bias-cut from matte crêpe, the Phantom falls like a whisper. A deliberately displaced neckline creates asymmetric depth — a deliberate disruption of expected feminine form.',
    material: 'Matte Silk Crêpe',
    care: 'Hand wash cold. Lay flat to dry.',
    image: '/assets/editorial/phantom_detail_1.png',
    imageAlt: 'Phantom Draped Dress — editorial portrait',
    editorial: 'Where form meets dissolution. A sculpture in motion.',
  },
  {
    id: 'um-003',
    name: 'Senate Trousers',
    collection: 'The Archive',
    price: 890,
    category: 'Trousers',
    description:
      'A wide, commanding leg. Pressed with military precision. The Senate Trousers are the foundation of power dressing — assertive, deliberate, unwavering.',
    material: 'Wool-Mohair Blend',
    care: 'Dry clean only.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=80',
    imageAlt: 'Senate Trousers — editorial detail',
    editorial: 'Every seam is a sentence. Every press is a statement.',
  },
  {
    id: 'um-004',
    name: 'Meridian Blazer',
    collection: 'Void Collection',
    price: 1950,
    category: 'Tailoring',
    chip: 'Limited Edition',
    description:
      'The Meridian is a study in structured rebellion. Peak lapels that break convention, a waist that questions tradition, and a back vent that refuses containment.',
    material: 'Italian Fresco Wool',
    care: 'Dry clean only. Steam gently.',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=700&q=80',
    imageAlt: 'Meridian Blazer — editorial full length',
    editorial: 'Tailoring as manifesto. Structure as seduction.',
  },
  {
    id: 'um-005',
    name: 'The Cenotaph Scarf',
    collection: 'The Archive',
    price: 420,
    category: 'Accessories',
    chip: 'New Arrival',
    description:
      'Woven in the tradition of the Lyonnaise silk masters. The Cenotaph Scarf is 210cm of pure memorial — an heirloom worn now.',
    material: '100% Mulberry Silk',
    care: 'Dry clean or hand wash cold in silk-safe detergent.',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700&q=80',
    imageAlt: 'The Cenotaph Scarf — editorial close-up',
    editorial: 'An object of memory. A thread of continuity.',
  },
  {
    id: 'um-006',
    name: 'Nocturne Knit',
    collection: 'The Archive',
    price: 760,
    category: 'Knitwear',
    description:
      'A heavy-gauge turtleneck knit in extra-fine merino. The Nocturne holds its shape like a resolve — soft in touch, absolute in presence.',
    material: 'Extra-Fine Merino Wool',
    care: 'Hand wash cold. Reshape and lay flat to dry.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80',
    imageAlt: 'Nocturne Knit — editorial portrait',
    editorial: 'The warmth of restraint. The comfort of conviction.',
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const collections = [
  {
    name: 'Void Collection',
    description:
      'The inaugural collection. An exploration of the space between darkness and light, structure and dissolution.',
    season: 'AW 2025',
    image: '/assets/editorial/phantom_detail_2.png',
  },
  {
    name: 'The Archive',
    description:
      'Timeless silhouettes elevated through material mastery. Built to last beyond seasons.',
    season: 'Perennial',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=900&q=80',
  },
];
