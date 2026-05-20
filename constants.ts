export const SALON_INFO = {
  name: 'BARBER & KHO',
  phone: '06 16 07 91 79',
  phoneFormatted: '+33616079179',
  address: '46 Rue de Paris, 91100 Corbeil-Essonnes, France',
  email: 'barberandkho@gmail.com.', // Placeholder
  tiktok: '@barberandkho',
  instagram: '@barberandkho',
  bookingUrl: '#',
  mapQuery: '46 Rue de Paris, 91100 Corbeil-Essonnes, France',
}; 

export const SERVICES = [
  { id: 'coupe-homme', name: 'Coupe Homme', price: 15, duration: '30 min', description: 'Création ou rafraîchissement.' },
  { id: 'coupe-barbe', name: 'Coupe + Barbe', price: 20, duration: '45 min', description: 'Soin complet sur mesure.' },
  { id: 'boule-a-zero', name: 'Coupe Boule à Zéro', price: 12, duration: '20 min', description: 'Tonte uniforme à blanc.' },
  { id: 'barbe', name: 'Barbe Seule', price: 8, duration: '15 min', description: 'Taille, contours et soin.' },
  { id: 'boule-barbe', name: 'Coupe Boule à Zéro + Barbe', price: 15, duration: '30 min', description: 'Le combo parfait.' },
  { id: 'enfant', name: 'Coupe Enfant', price: 10, duration: '20 min', description: 'Pour les moins de 12 ans.' },
  { id: 'enfant-motifs', name: 'Coupe Enfant avec Motifs', price: 12, duration: '30 min', description: 'Hair design personnalisé.' },
  { id: 'contours', name: 'Contours', price: 8, duration: '10 min', description: 'Finition nette des lignes.' },
];

export const SCHEDULE = [
  { day: 'Lundi', hours: '10:00 - 20:30'},
  { day: 'Mardi', hours: '10:00 - 20:30' },
  { day: 'Mercredi', hours: '10:00 - 20:30' },
  { day: 'Jeudi', hours: '10:00 - 20:30' },
  { day: 'Vendredi', hours: '10:00 - 20:00' },
  { day: 'Samedi', hours: '09:00 - 20:00' },
  { day: 'Dimanche', hours: '10:00 - 20:30'},
];

export const TESTIMONIALS = [
  { id: 1, name: 'Julien M.', text: 'Une expérience de coupe exceptionnelle. Le souci du détail est impressionnant.', rating: 5 },
  { id: 2, name: 'Antoine D.', text: 'L\'ambiance est incroyable, on se sent vraiment dans un club privé. Résultat impeccable.', rating: 5 },
  { id: 3, name: 'Sami K.', text: 'Le meilleur barber que j\'ai fait, de loin. Le fondu est parfait.', rating: 5 },
];
