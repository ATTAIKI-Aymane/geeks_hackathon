const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { search, category, color } = req.query;

    // Crée un filtre dynamique selon ce que l'utilisateur a rempli
    const filter = {};
    if (search) filter.name = { $regex: search, $options: 'i' }; // recherche insensible à la casse
    if (category) filter.category = category;
    if (color) filter.color = color;

    const products = await Product.find(filter);
    res.render('products', { products, search, category, color });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send('Produit non trouvé');
    res.render('product-detail', { product });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  }
};
