require('dotenv').config(); // doit être la première ligne

const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const session = require('express-session'); // <-- ajouter
const connectDB = require('./models/db');

const app = express();

// Connexion MongoDB
connectDB();

// Middlewares AVANT routes
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sessions
app.use(session({
  secret: 'monSecretSuperSecret', // change-le par une vraie clé
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 } // 1h
}));

// Mettre l'utilisateur dans res.locals pour tous les templates
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});

// Layouts
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('layout', 'layouts/main');

app.use(express.static('public'));

// Routes
app.use('/', require('./routes/index.routes'));
app.use('/products', require('./routes/product.routes'));
app.use('/', require('./routes/auth.routes'));

// Route de test (facultative)
app.get('/home', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  res.render('home', { user: req.session.user });
});

app.listen(3000, () =>
  console.log('🚀 Server running on http://localhost:3000')
);
