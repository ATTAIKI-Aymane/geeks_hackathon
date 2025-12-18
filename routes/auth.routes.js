// routes/auth.routes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// GET page login
router.get('/login', authController.getLogin);

// POST login form
router.post('/login', authController.postLogin);


// GET logout
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) console.log(err);
    res.redirect('/login');
  });
});


module.exports = router;