const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.list);
router.get('/new', productController.newForm);
router.post('/new', productController.create);

module.exports = router;
