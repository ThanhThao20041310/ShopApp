const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

router.get('/', supplierController.list);
router.get('/new', supplierController.newForm);
router.post('/new', supplierController.create);

module.exports = router;
