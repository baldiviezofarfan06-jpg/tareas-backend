const repo = require("../repositories/taskRepository");
const notFound = require("../utils/notFound");

exports.list = (user, query) => {
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.category) filter.category = query.category;
  return repo.list(user, filter);
};
exports.get = async (id, user) => notFound(await repo.get(id, user));
exports.create = (user, data) => repo.create({ ...data, user });
exports.update = async (id, user, data) => notFound(await repo.update(id, user, data));
exports.remove = async (id, user) => notFound(await repo.remove(id, user));