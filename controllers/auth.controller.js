const User = require('../models/user');
const bcrypt = require('bcryptjs'); // si tu utilises le hashing

exports.getLogin = (req, res) => {
  res.render('login');
};

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  
  if (!user) return res.send('❌ Invalid credentials');

  const isMatch = await bcrypt.compare(password, user.password); // si hashed
  if (isMatch) {
    req.session.user = { username: user.username }; // stocker l'utilisateur
    res.redirect('/home'); // rediriger vers accueil
  } else {
    res.send('❌ Invalid credentials');
  }
};
