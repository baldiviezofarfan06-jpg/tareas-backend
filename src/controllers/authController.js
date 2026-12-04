const authService = require("../services/authService");

exports.register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({ message: "Registrado. Revisá tu correo para verificar.", user });
  } catch (e) { next(e); }
};

exports.verify = async (req, res, next) => {
  try {
    await authService.verify(req.params.token);
    res.send("Cuenta verificada. Ya podés iniciar sesión.");
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    res.json(await authService.login(req.body));
  } catch (e) { next(e); }
};