const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const mongoose = require('mongoose');
mongoose.set('strictQuery', true);
const path = require('path');
const passport = require('passport');
const flash = require('connect-flash');
const session = require('express-session');
const { ensureAuthenticated } = require('./config/auth');

const app = express();
app.locals.siteUrl = 'https://cardsequel.cc';
app.use(
  '/vendor/intl-tel-input',
  express.static(path.join(__dirname, 'node_modules/intl-tel-input/dist'))
);
app.use(express.static(path.join(__dirname, 'assets')));

if (process.env.SITE_URL) {
  const configuredSiteUrl = new URL(process.env.SITE_URL);
  if (
    !['http:', 'https:'].includes(configuredSiteUrl.protocol) ||
    configuredSiteUrl.pathname !== '/' ||
    configuredSiteUrl.search ||
    configuredSiteUrl.hash
  ) {
    throw new Error('SITE_URL must be an http(s) origin, such as https://example.com');
  }
  app.locals.siteUrl = configuredSiteUrl.origin;
}

app.use((req, res, next) => {
  res.locals.siteUrl = app.locals.siteUrl || `${req.protocol}://${req.get('host')}`;
  res.locals.canonicalUrl = `${res.locals.siteUrl}${req.path}`;
  res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});

// Passport Config
require('./config/passport')(passport);


// DB Config
const db = require('./config/keys').mongoURI;
if (!db) {
  throw new Error('MongoDB URI is not configured. Set MONGO_URI or MONGODB_URI in the server environment.');
}

// Connect to MongoDB
mongoose
  .connect(db)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// EJS
app.use(expressLayouts);
app.set('view engine', 'ejs');

// Express body parser
app.use(express.urlencoded({ extended: true }));

// Express session
app.use(
  session({
    secret: 'secret',
    resave: true,
    saveUninitialized: true
  })
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Connect flash
app.use(flash());

// Global variables
app.use(function(req, res, next) {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.error = req.flash('error');
  next();
});

// Routes
app.use('/', require('./routes/index.js'));
app.use('/users', require('./routes/users.js'));

app.use((req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(404).render('notfound-page', { layout: false });
  }

  return ensureAuthenticated(req, res, () =>
    res.status(404).render('notfound-auth', { user: req.user, layout: false })
  );
});

app.use((err, req, res, next) => {
  console.error('Request failed:', err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = Number.isInteger(err.status) && err.status >= 400 && err.status < 600
    ? err.status
    : 500;

  if (req.accepts('html')) {
    return res.status(statusCode).render('server-error', {
      layout: false,
      returnUrl: req.isAuthenticated() ? '/dashboard' : '/'
    });
  }

  return res.status(statusCode).json({
    error: statusCode >= 500 ? 'Internal Server Error' : 'Request failed'
  });
});



const PORT = process.env.PORT || 4000;

app.listen(PORT, console.log(`Server started on port ${PORT}`));
