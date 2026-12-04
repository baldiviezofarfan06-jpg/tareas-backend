const Category = require("../models/Category");

exports.list = (user) => Category.find({ user });
exports.get = (id, user) => Category.findOne({ _id: id, user });
exports.create = (data) => Category.create(data);
exports.update = (id, user, data) =>
  Category.findOneAndUpdate({ _id: id, user }, data, { new: true, runValidators: true });
exports.remove = (id, user) => Category.findOneAndDelete({ _id: id, user });