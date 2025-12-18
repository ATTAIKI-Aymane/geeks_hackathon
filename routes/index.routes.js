const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('home', { title: 'Page d\'Accueil' }); // <-- title défini ici
});

module.exports = router;
