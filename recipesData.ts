
import { Recipe } from './types';

export const RECIPES_DB: Recipe[] = [
  {
    id: '1',
    title: 'L\'Omelette Parfaite au Beurre Noisette',
    prepTime: '10 min',
    difficulty: 'Facile',
    ingredients: ['6 Oeufs frais', 'Persil plat', 'Ciboulette', '30g de Beurre', 'Fleur de sel', 'Poivre'],
    missingIngredients: [],
    instructions: [
      'Cassez les oeufs dans un bol. L\'astuce suprême : ne les battez pas trop longtemps. Utilisez une fourchette pour simplement briser les jaunes et mélanger grossièrement avec les blancs. On veut voir des traces blanches et jaunes pour une texture variée.',
      'Ciselez vos herbes très finement au dernier moment pour garder tout le parfum.',
      'Faites chauffer une poêle à feu moyen-vif. Ajoutez le beurre. Attendez qu\'il fonde et commence à "chanter". Dès qu\'il prend une couleur ambrée (beurre noisette) et sent le biscuit, versez les oeufs.',
      'Ramenez énergiquement les bords vers le centre avec une spatule souple pendant 30 secondes. Cela crée du volume.',
      'Baissez le feu, saupoudrez les herbes, et roulez l\'omelette délicatement. Elle doit rester "baveuse" à l\'intérieur.'
    ],
    tips: 'Ne salez qu\'à la toute fin, juste avant de servir. Le sel ajouté avant la cuisson "cuit" les protéines et rend l\'omelette moins moelleuse.',
    isVegetarian: true,
    isGlutenFree: true,
    isBudget: true,
    isQuick: true
  },
  {
    id: '2',
    title: 'Vrai Spaghetti Carbonara (Senza Panna)',
    prepTime: '15 min',
    difficulty: 'Moyen',
    ingredients: ['400g Spaghetti', '200g Guanciale ou Lardons', '5 Jaunes d\'oeufs', '80g Pecorino ou Parmesan', 'Poivre noir'],
    missingIngredients: [],
    instructions: [
      'Cuisez les pâtes dans une eau bouillante. Attention : salez très peu l\'eau, car la charcuterie et le fromage sont déjà très salés.',
      'Coupez la viande en petits dés. Faites-la dorer dans une poêle sans graisse ajoutée, en commençant à froid pour faire fondre le gras doucement jusqu\'à ce que ce soit croustillant.',
      'Dans un bol, mélangez les jaunes d\'oeufs, le fromage râpé et beaucoup de poivre noir concassé. Ajoutez une louche d\'eau de cuisson des pâtes pour créer une crème onctueuse.',
      'Égouttez les pâtes (gardez de l\'eau !) et jetez-les dans la poêle avec la viande et son gras chaud. Mélangez bien.',
      'ÉTEIGNEZ LE FEU (vital !). Versez le mélange oeuf/fromage. Remuez sans arrêt. La chaleur des pâtes va créer une sauce crémeuse magique sans cuire l\'oeuf.'
    ],
    tips: 'Le secret réside dans l\'émulsion : l\'amidon de l\'eau des pâtes mélangé au gras de la viande et aux jaunes d\'oeufs crée la crème, sans jamais utiliser de crème fraîche !',
    isVegetarian: false,
    isGlutenFree: false,
    isBudget: true,
    isQuick: true
  },
  {
    id: '3',
    title: 'Salade Caprese au Basilic Frais',
    prepTime: '5 min',
    difficulty: 'Facile',
    ingredients: ['Tomates', 'Mozzarella', 'Basilic frais', 'Huile d\'olive', 'Sel'],
    missingIngredients: [],
    instructions: [
      'Tranchez les tomates et la mozzarella en rondelles régulières d\'environ 5mm.',
      'Alternez les tranches sur une assiette pour un joli visuel.',
      'Intercalez de grandes feuilles de basilic frais entre chaque étage.',
      'Arrosez généreusement avec une huile d\'olive de qualité.',
      'Terminez par une pointe de fleur de sel au dernier moment.'
    ],
    tips: 'Sortez la mozzarella du frigo 30 minutes avant : elle sera beaucoup plus crémeuse et parfumée à température ambiante.',
    isVegetarian: true,
    isGlutenFree: true,
    isBudget: false,
    isQuick: true
  },
  {
    id: '14',
    title: 'Shakshuka Express & Fondante',
    prepTime: '20 min',
    difficulty: 'Facile',
    ingredients: ['4 Oeufs', '1 boîte de Tomates', '1 Oignon', '1 Poivron', 'Ail', 'Paprika', 'Cumin'],
    missingIngredients: [],
    instructions: [
      'Faites revenir l\'oignon et le poivron émincés dans de l\'huile d\'olive jusqu\'à ce qu\'ils soient bien tendres.',
      'Ajoutez l\'ail haché et les épices. Laissez chauffer 1 minute pour libérer les arômes avant de verser les tomates.',
      'Laissez mijoter la sauce 10 minutes à feu doux pour qu\'elle épaississe.',
      'Faites 4 petits puits dans la sauce et cassez-y les oeufs délicatement.',
      'Couvrez et laissez cuire 3 à 5 minutes : le blanc doit être cuit mais le jaune doit rester coulant comme du velours.'
    ],
    tips: 'Dégustez directement dans la poêle avec du pain frais pour saucer la tomate épicée et le jaune d\'oeuf.',
    isVegetarian: true,
    isGlutenFree: true,
    isBudget: true,
    isQuick: true
  }
];
