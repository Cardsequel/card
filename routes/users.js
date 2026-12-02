const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const passport = require('passport');
const {
  parsePhoneNumberFromString,
  isSupportedCountry
} = require('libphonenumber-js/max');
// Load User model
const User = require('../models/User');
const UnsubscribedEmail = require('../models/UnsubscribedEmail');
const { forwardAuthenticated } = require('../config/auth');

function isValidCsrfToken(suppliedToken, storedToken) {
  return (
    typeof suppliedToken === 'string' &&
    typeof storedToken === 'string' &&
    /^[a-f0-9]{64}$/.test(suppliedToken) &&
    /^[a-f0-9]{64}$/.test(storedToken) &&
    crypto.timingSafeEqual(Buffer.from(suppliedToken), Buffer.from(storedToken))
  );
}

function isValidEmailAddress(email) {
  return (
    typeof email === 'string' &&
    email.length <= 254 &&
    !/[\r\n]/.test(email) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

async function addToUnsubscribedList(email) {
  if (!isValidEmailAddress(email)) {
    throw new Error('Cannot save an invalid email address to the unsubscribe list.');
  }

  try {
    await UnsubscribedEmail.updateOne(
      { normalizedEmail: email.toLowerCase() },
      { $setOnInsert: { email, normalizedEmail: email.toLowerCase() } },
      { upsert: true, runValidators: true }
    ).exec();
  } catch (error) {
    if (error.code !== 11000) {
      throw error;
    }
  }
}

// Login Page
router.get('/login', forwardAuthenticated, (req, res) => res.render('login'));

// Register Page
router.get('/register', forwardAuthenticated, (req, res) => res.render('register'));

router.get('/unsubscribe/:token', async (req, res, next) => {
  const { token } = req.params;
  res.set('Cache-Control', 'no-store');
  res.set('Referrer-Policy', 'no-referrer');
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return res.status(400).render('unsubscribe', { unsubscribed: false });
  }

  const unsubscribeTokenHash = crypto.createHash('sha256').update(token).digest('hex');
  try {
    const account = await User.findOne({ unsubscribeTokenHashes: unsubscribeTokenHash })
      .select('email')
      .lean()
      .exec();
    if (!account || typeof account.email !== 'string') {
      return res.status(400).render('unsubscribe', { unsubscribed: false });
    }

    const email = account.email.trim();
    await addToUnsubscribedList(email);

    await User.updateOne(
      { _id: account._id },
      { $set: { unsubscribeTokenHashes: [] } }
    ).exec();

    return res.render('unsubscribe', { unsubscribed: true });
  } catch (error) {
    return next(error);
  }
});

router.get('/unsubscribe-email/:email', async (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('Referrer-Policy', 'no-referrer');

  const email = req.params.email;
  if (!isValidEmailAddress(email)) {
    return res.status(400).render('unsubscribe', { unsubscribed: false });
  }

  try {
    await addToUnsubscribedList(email);
    return res.render('unsubscribe', { unsubscribed: true });
  } catch (error) {
    return next(error);
  }
});

// Register
router.post('/register', async (req, res, next) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const first_name = typeof body.first_name === 'string' ? body.first_name.trim() : '';
  const last_name = typeof body.last_name === 'string' ? body.last_name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const password2 = typeof body.password2 === 'string' ? body.password2 : '';
  const phoneInput = typeof body.phone === 'string' ? body.phone.trim() : '';
  const submittedCountry =
    typeof body.phone_country === 'string' ? body.phone_country.toUpperCase() : '';
  const code = body.code;
  const errors = [];
  let phone;

  if (!first_name || !last_name || !email || !password || !password2 || !phoneInput) {
    errors.push({ msg: 'Please enter all fields' });
  }

  if (password && password !== password2) {
    errors.push({ msg: 'Passwords do not match' });
  }

  if (password && password.length < 6) {
    errors.push({ msg: 'Password must be at least 6 characters' });
  }

  if (phoneInput && phoneInput.length <= 64) {
    try {
      const country = /^[A-Z]{2}$/.test(submittedCountry) &&
        isSupportedCountry(submittedCountry)
        ? submittedCountry
        : undefined;
      phone = parsePhoneNumberFromString(phoneInput, country);
    } catch (error) {
      phone = undefined;
    }
  }

  if (phoneInput && (!phone || !phone.isValid())) {
    errors.push({ msg: 'Please enter a valid phone number, including its country code' });
  } else if (phone) {
    phone = phone.number;
  }

  const renderRegistrationForm = (formErrors) => res.status(400).render('register', {
    errors: formErrors,
    first_name,
    last_name,
    email,
    phone: phoneInput,
    phone_country: submittedCountry
  });

  if (errors.length > 0) {
    return renderRegistrationForm(errors);
  }

  try {
    const existingUser = await User.findOne({ email }).exec();
    if (existingUser) {
      return renderRegistrationForm([{ msg: 'Email already exists' }]);
    }

    const referalcode = first_name + Math.floor(Math.random() * 76876559);
    const newUser = new User({
      first_name,
      last_name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
      code,
      referalcode
    });

    await newUser.save();
    req.flash('success_msg', 'You are now registered and can log in');
    return res.redirect('/users/login');
  } catch (error) {
    return next(error);
  }
});

router.get('/reset-password/:token', async (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('Referrer-Policy', 'no-referrer');
  const { token } = req.params;
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return res.status(400).render('reset-password', {
      layout: false,
      tokenValid: false
    });
  }

  try {
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const account = await User.findOne({
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { $gt: new Date() }
    }).select('_id email').lean().exec();

    if (!account) {
      return res.status(400).render('reset-password', {
        layout: false,
        tokenValid: false
      });
    }

    req.session.passwordResetCsrfToken = crypto.randomBytes(32).toString('hex');
    res.set('Cache-Control', 'no-store');
    return res.render('reset-password', {
      layout: false,
      token,
      email: account.email,
      csrfToken: req.session.passwordResetCsrfToken,
      tokenValid: true
    });
  } catch (error) {
    return next(error);
  }
});

router.post('/reset-password/:token', async (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  const { token } = req.params;
  const body = req.body || {};
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return res.status(400).render('reset-password', {
      layout: false,
      tokenValid: false
    });
  }

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  let account;
  try {
    account = await User.findOne({
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { $gt: new Date() }
    }).select('email').lean().exec();
  } catch (error) {
    return next(error);
  }
  if (!account) {
    delete req.session.passwordResetCsrfToken;
    return res.status(400).render('reset-password', {
      layout: false,
      tokenValid: false
    });
  }

  if (!isValidCsrfToken(body._csrf, req.session.passwordResetCsrfToken)) {
    return res.status(400).render('reset-password', {
      layout: false,
      token,
      email: account.email,
      tokenValid: true,
      errors: ['This form expired. Reload the page and try again.']
    });
  }

  const { password, password2 } = body;
  const errors = [];
  if (typeof password !== 'string' || typeof password2 !== 'string' || !password || !password2) {
    errors.push('Please enter and confirm your new password.');
  } else {
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters.');
    }
    if (password !== password2) {
      errors.push('Passwords do not match.');
    }
  }

  if (errors.length) {
    return res.status(400).render('reset-password', {
      layout: false,
      token,
      email: account.email,
      csrfToken: req.session.passwordResetCsrfToken,
      tokenValid: true,
      errors
    });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await User.updateOne(
      {
        passwordResetTokenHash: tokenHash,
        passwordResetExpires: { $gt: new Date() }
      },
      {
        $set: { password: hashedPassword },
        $unset: { passwordResetTokenHash: 1, passwordResetExpires: 1 }
      }
    ).exec();

    if (result.nModified !== 1) {
      delete req.session.passwordResetCsrfToken;
      return res.status(400).render('reset-password', {
        layout: false,
        tokenValid: false
      });
    }

    delete req.session.passwordResetCsrfToken;
    req.flash('success_msg', 'Your password has been reset. You can now log in.');
    return res.redirect('/users/login');
  } catch (error) {
    return next(error);
  }
});

// Login
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash('error', info.message);
      return res.redirect('/users/login');
    }

    const returnTo = req.session.returnTo;
    delete req.session.returnTo;
    return req.logIn(user, loginError => {
      if (loginError) {
        return next(loginError);
      }
      if (typeof returnTo === 'string') {
        try {
          const destination = new URL(returnTo, 'http://localhost');
          if (destination.origin === 'http://localhost') {
            return res.redirect(`${destination.pathname}${destination.search}${destination.hash}`);
          }
        } catch (error) {
          return next(error);
        }
      }
      return res.redirect(user.category === 'admin' ? '/admin-dashboard' : '/dashboard');
    });
  })(req, res, next);
});

// Logout
router.get('/logout', (req, res, next) => {
  req.logout(error => {
    if (error) {
      return next(error);
    }

    req.flash('success_msg', 'You are logged out');
    return res.redirect('/users/login');
  });
});

module.exports = router;
