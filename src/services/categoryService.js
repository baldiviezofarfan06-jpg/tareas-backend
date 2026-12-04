const repo = require("../repositories/categoryRepository");
const notFound = require("../utils/notFound");

exports.list = (user) => repo.list(user);
exports.get = async (id, user) => notFound(await repo.get(id, user));
exports.create = (user, data) => repo.create({ ...data, user });
exports.update = async (id, user, data) => notFound(await repo.update(id, user, data));
exports.remove = async (id, user) => notFound(await repo.remove(id, user));