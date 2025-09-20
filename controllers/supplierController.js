const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { title: 'Nhà cung cấp', suppliers });
};

exports.newForm = (req, res) => {
  res.render('suppliers/new', { title: 'Thêm nhà cung cấp' });
};

exports.create = async (req, res) => {
  await Supplier.create(req.body);
  res.redirect('/suppliers');
};
