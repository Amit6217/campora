const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
    res.render('clubs/clubs', { title: 'Clubs', page: 'club' }); 
});

module.exports = router;