const s = require("../services/taskService");

exports.list = async (req, res, next) => {
  try { res.json(await s.list(req.userId, req.query)); } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try { res.json(await s.get(req.params.id, req.userId)); } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try { res.status(201).json(await s.create(req.userId, req.body)); } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try { res.json(await s.update(req.params.id, req.userId, req.body)); } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try { await s.remove(req.params.id, req.userId); res.json({ message: "Eliminada" }); } catch (e) { next(e); }
};