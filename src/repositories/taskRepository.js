const Task = require("../models/Task");

exports.list = (user, filter = {}) => Task.find({ user, ...filter }).populate("category");
exports.get = (id, user) => Task.findOne({ _id: id, user }).populate("category");
exports.create = (data) => Task.create(data);
exports.update = (id, user, data) =>
  Task.findOneAndUpdate({ _id: id, user }, data, { new: true, runValidators: true }).populate("category");
exports.remove = (id, user) => Task.findOneAndDelete({ _id: id, user });