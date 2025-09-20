const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
  const products = await Product.find().populate('supplierId');
  res.render('products/index', { title: 'Sản phẩm', products });
};

exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { title: 'Thêm sản phẩm', suppliers });
};

exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};
