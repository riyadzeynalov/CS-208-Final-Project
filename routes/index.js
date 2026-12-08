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

router.get('/api/comments', function (req, res) {
  const pageSize = 10;
  const page = req.query.page === undefined ? 1 : Number(req.query.page);

  if (!Number.isSafeInteger(page) || page < 1 || page > 1000000) {
    return res.status(400).json({ message: 'Enter a valid page number.' });
  }

  const offset = (page - 1) * pageSize;
  const sql = `
    SELECT id, name, message, created_at
    FROM comments
    ORDER BY id DESC
    LIMIT ? OFFSET ?
  `;

  req.db.query(sql, [pageSize + 1, offset], function (error, rows) {
    if (error) {
      console.error('Could not load comments:', error);
      return res.status(503).json({
        message: 'Comments are temporarily unavailable. Please try again.'
      });
    }

    res.json({
      comments: rows.slice(0, pageSize),
      hasMore: rows.length > pageSize
    });
  });
});

router.post('/api/comments', function (req, res) {
  const { name, message } = req.body || {};

  if (typeof name !== 'string' || typeof message !== 'string') {
    return res.status(400).json({
      message: 'Enter your name and a comment.'
    });
  }

  const cleanName = name.trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanMessage) {
    return res.status(400).json({
      message: 'Your name and comment cannot be blank.'
    });
  }

  if (name.length > 60 || message.length > 1000) {
    return res.status(400).json({
      message: 'Use up to 60 characters for your name and 1,000 for your comment.'
    });
  }

  const sql = 'INSERT INTO comments (name, message) VALUES (?, ?)';

  req.db.query(sql, [cleanName, cleanMessage], function (error) {
    if (error) {
      console.error('Could not save comment:', error);
      return res.status(503).json({
        message: 'We couldn’t save your comment. Please try again.'
      });
    }

    return res.status(201).json({ message: 'Comment posted.' });
  });
});

module.exports = router;