export default async (req, context) => {
  const products = [
    {
      id: 'p1',
      nameEn: 'Avakaya (Raw Mango)',
      nameTe: 'ఆవకాయ పచ్చడి',
      description: 'తాత కాలం రుచి',
      emoji: '🥭',
      prices: {
        '250g': 150,
        '500g': 280,
        '1kg': 550
      },
      spicyLevel: 3,
      image: 'https://images.unsplash.com/photo-1627308595229-7830f5c95936?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 'p2',
      nameEn: 'Gongura Chicken',
      nameTe: 'గోంగూర చికెన్',
      description: 'ఆంధ్ర స్పెషల్',
      emoji: '🍗',
      prices: {
        '250g': 250,
        '500g': 480,
        '1kg': 900
      },
      spicyLevel: 3,
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 'p3',
      nameEn: 'Lemon Pickle',
      nameTe: 'నిమ్మకాయ పచ్చడి',
      description: 'పుల్ల పుల్లగా కారం కారంగా',
      emoji: '🍋',
      prices: {
        '250g': 120,
        '500g': 220,
        '1kg': 400
      },
      spicyLevel: 2,
      image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 'p4',
      nameEn: 'Tomato Pickle',
      nameTe: 'టొమాటో పచ్చడి',
      description: 'అన్నంలోకి ఇడ్లీలోకి సూపర్',
      emoji: '🍅',
      prices: {
        '250g': 130,
        '500g': 240,
        '1kg': 450
      },
      spicyLevel: 2,
      image: 'https://images.unsplash.com/photo-1595856454378-01d7ed0fb001?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 'p5',
      nameEn: 'Garlic Pickle',
      nameTe: 'వెల్లుల్లి పచ్చడి',
      description: 'ఆరోగ్యానికి మంచిది',
      emoji: '🧄',
      prices: {
        '250g': 160,
        '500g': 300,
        '1kg': 580
      },
      spicyLevel: 3,
      image: 'https://images.unsplash.com/photo-1550066121-c4fc8740523e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 'p6',
      nameEn: 'Mixed Veg Pickle',
      nameTe: 'మిక్స్డ్ పచ్చడి',
      description: 'అన్ని కూరగాయల మేలు కలయిక',
      emoji: '🥕',
      prices: {
        '250g': 140,
        '500g': 260,
        '1kg': 500
      },
      spicyLevel: 1,
      image: 'https://images.unsplash.com/photo-1627308595229-7830f5c95936?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    }
  ];

  return new Response(JSON.stringify(products), {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};
