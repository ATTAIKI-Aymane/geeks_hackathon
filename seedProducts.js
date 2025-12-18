require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product'); // ton modèle Product.js

const products = [
  // Ordinateurs
  {
    name: 'Laptop Pro 15',
    description: 'Ordinateur portable puissant pour le travail',
    category: 'Ordinateurs',
    color: 'Noir',
    price: 1200,
    image: 'laptop1.jpg'
  },
  {
    name: 'Laptop Air 13',
    description: 'Ordinateur léger pour déplacements',
    category: 'Ordinateurs',
    color: 'Gris',
    price: 1000,
    image: 'laptop2.jpg'
  },
  {
    name: 'Gaming Beast 17',
    description: 'Laptop pour gamers avec carte graphique haute performance',
    category: 'Ordinateurs',
    color: 'Rouge',
    price: 1500,
    image: 'laptop3.jpg'
  },

  // Smartphones
  {
    name: 'Smartphone X',
    description: 'Smartphone avec écran OLED',
    category: 'Smartphones',
    color: 'Noir',
    price: 800,
    image: 'phone1.jpg'
  },
  {
    name: 'Smartphone Y',
    description: 'Smartphone avec grande autonomie',
    category: 'Smartphones',
    color: 'Bleu',
    price: 700,
    image: 'phone2.jpg'
  },
  {
    name: 'Smartphone Z',
    description: 'Smartphone compact et performant',
    category: 'Smartphones',
    color: 'Blanc',
    price: 650,
    image: 'phone3.jpg'
  },

  // Accessoires
  {
    name: 'Souris Gaming',
    description: 'Souris avec DPI réglable',
    category: 'Accessoires',
    color: 'Noir',
    price: 50,
    image: 'accessory1.jpg'
  },
  {
    name: 'Clavier Mécanique',
    description: 'Clavier avec touches rétroéclairées',
    category: 'Accessoires',
    color: 'Noir',
    price: 80,
    image: 'accessory2.jpg'
  },
  {
    name: 'Casque Audio',
    description: 'Casque avec micro intégré',
    category: 'Accessoires',
    color: 'Rouge',
    price: 60,
    image: 'accessory3.jpg'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Supprimer tous les produits existants (optionnel)
    await Product.deleteMany({});
    console.log('🗑️  All old products removed');

    // Insérer les produits
    await Product.insertMany(products);
    console.log('✅ Products inserted successfully');

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
