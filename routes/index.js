const express = require('express');
const router = express.Router();

router.get('/', function (req, res) {
  res.render('index', {
    title: 'Home',
    active: '/'
  });
});

router.get('/menu', function (req, res) {
  res.render('menu', {
    title: 'Menu',
    active: '/menu'
  });
});

router.get('/about', function (req, res) {
  res.render('about', {
    title: 'About Us',
    active: '/about'
  });
});

router.get('/comments', function (req, res) {
  res.render('comments', {
    title: 'Comments',
    active: '/comments'
  });
});

module.exports = router;