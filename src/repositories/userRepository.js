const User = require("../models/User");

exports.findByEmail = (email) => User.findOne({ email });
exports.findByToken = (token) => User.findOne({ verifyToken: token });
exports.create = (data) => User.create(data);
exports.save = (user) => user.save();