import feuillesManioc from '../assets/feuilles_manioc.png'

export interface Recipe {
  slug: string
  title: string
  description: string
  image: string
  duration: string
  difficulty: 'Facile' | 'Moyen' | 'Difficile'
  ingredients: string[]
  steps: string[]
}

export const recipes: Recipe[] = [
  {
    slug: 'Feuilles de manioc',
    title: 'Feuilles de manioc',
    description: 'Un plat traditionnel de la cuisine gabonaise rappelant les douces journées à la maison.',
    image: feuillesManioc,
    duration: '35 min',
    difficulty: 'Facile',
    ingredients: ['1 kg de feuille de manioc', '200 g de poisson fumé', '3 gousses d’ail', '200ml huile de palme rouge', 'Herbes de Provence', 'Sel et poivre'],
    steps: [
      'Lavez soigneusement les feuilles de manioc.',
      'Les hacher et les piller pour ramollir la texture.',
      'Les bouillir lentement pour neutraliser les toxines.',
      'Quand c est bien pateux ajouter ajouter l ail écrasé, poireaux & oignon émincé.',
      'Mélangez bien puis ajoutez le poisson fumée et mélanger encore.',
      'Servez chaud.',
    ],
  },
  {
    slug: 'pancakes-banane',
    title: 'Pancakes à la banane',
    description: 'Des pancakes moelleux et rapides pour un petit-déjeuner gourmand.',
    image: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=900&q=80',
    duration: '20 min',
    difficulty: 'Facile',
    ingredients: ['2 bananes mûres', '2 œufs', '100 g de farine', '200 ml de lait', '1 pincée de sel', '1 cuillère à café de levure chimique'],
    steps: [
      'Écrasez les bananes dans un bol.',
      'Ajoutez les œufs, le lait et mélangez.',
      'Incorporez la farine, la levure et le sel.',
      'Faites chauffer une poêle légèrement huilée.',
      'Versez des louches de pâte et faites cuire 2 minutes de chaque côté.',
      'Servez avec du sirop d’érable ou des fruits frais.',
    ],
  },
  {
    slug: 'curry-pois-chiches',
    title: 'Curry de pois chiches',
    description: 'Un plat végétarien parfumé, riche en protéines et en épices douces.',
    image: 'https://images.unsplash.com/photo-1543353071-087092ec3934?auto=format&fit=crop&w=900&q=80',
    duration: '40 min',
    difficulty: 'Moyen',
    ingredients: ['1 boîte de pois chiches', '1 oignon', '2 gousses d’ail', '1 boîte de tomates concassées', '200 ml de lait de coco', '2 cuillères à soupe de curry'],
    steps: [
      'Émincez l’oignon et faites-le revenir avec l’ail.',
      'Ajoutez le curry et remuez jusqu’à ce qu’il devienne parfumé.',
      'Ajoutez les tomates concassées et laissez mijoter 10 minutes.',
      'Incorporez les pois chiches égouttés et le lait de coco.',
      'Laissez cuire 15 minutes à feu doux.',
      'Servez avec du riz basmati et du coriandre frais.',
    ],
  },
  {
    slug: 'salade-quinoa-avocat',
    title: 'Salade de quinoa et avocat',
    description: 'Une salade fraîche et colorée, parfaite pour un déjeuner léger.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    duration: '15 min',
    difficulty: 'Facile',
    ingredients: ['150 g de quinoa', '1 avocat', '1 poignée de roquette', '10 tomates cerise', '1 citron', 'Huile d’olive', 'Sel et poivre'],
    steps: [
      'Faites cuire le quinoa selon les instructions du paquet et laissez refroidir.',
      'Coupez l’avocat et les tomates cerise.',
      'Mélangez le quinoa, la roquette, l’avocat et les tomates.',
      'Préparez une vinaigrette avec le jus de citron, l’huile, le sel et le poivre.',
      'Versez la vinaigrette sur la salade et mélangez délicatement.',
      'Servez frais.',
    ],
  },
  {
    slug: 'poulet-roti-romarin',
    title: 'Poulet rôti au romarin',
    description: 'Un grand classique du dimanche, croustillant à l’extérieur et tendre à l’intérieur.',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80',
    duration: '1 h 15 min',
    difficulty: 'Moyen',
    ingredients: ['1 poulet entier', '2 branches de romarin', '3 gousses d’ail', '3 cuillères à soupe d’huile d’olive', 'Sel et poivre'],
    steps: [
      'Préchauffez le four à 200°C.',
      'Frottez le poulet avec l’huile, le sel, le poivre et le romarin.',
      'Placez l’ail écrasé à l’intérieur du poulet.',
      'Enfournez 1 heure en arrosant toutes les 20 minutes.',
      'Laissez reposer 10 minutes avant de découper.',
      'Servez avec des légumes rôtis.',
    ],
  },
  {
    slug: 'cookies-pepites-chocolat',
    title: 'Cookies aux pépites de chocolat',
    description: 'Des cookies croustillants à l’extérieur et fondants au cœur.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    duration: '25 min',
    difficulty: 'Facile',
    ingredients: ['120 g de beurre', '100 g de sucre', '100 g de cassonade', '1 œuf', '200 g de farine', '1 cuillère à café de levure', '150 g de pépites de chocolat'],
    steps: [
      'Préchauffez le four à 180°C.',
      'Mélangez le beurre ramolli avec les sucres.',
      'Ajoutez l’œuf puis incorporez la farine et la levure.',
      'Ajoutez les pépites de chocolat.',
      'Formez des boules sur une plaque recouverte de papier cuisson.',
      'Cuisez 10 à 12 minutes jusqu’à ce que les bords soient dorés.',
    ],
  },
]
