const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const userRepo = require("../repositories/userRepository");
const { sendVerificationMail } = require("../utils/mailer");

exports.register = async ({ name, email, password }) => {
  if (await userRepo.findByEmail(email)) {
    const err = new Error("El email ya está registrado");
    err.status = 400;
    throw err;
  }
  const hashed = await bcrypt.hash(password, 10);
  const verifyToken = crypto.randomBytes(32).toString("hex");
  const user = await userRepo.create({ name, email, password: hashed, verifyToken });
  try {
    await sendVerificationMail(email, verifyToken);
  } catch (e) {
    console.log("No se pudo enviar el mail:", e.message);
    console.log("Link de verificación:", `${process.env.SERVER_URL}/auth/verify/${verifyToken}`);
  }
  return { id: user._id, email: user.email };
};

exports.verify = async (token) => {
  const user = await userRepo.findByToken(token);
  if (!user) {
    const err = new Error("Token inválido");
    err.status = 400;
    throw err;
  }
  user.isVerified = true;
  user.verifyToken = undefined;
  await userRepo.save(user);
};

exports.login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    const err = new Error("Credenciales inválidas");
    err.status = 401;
    throw err;
  }
  if (!user.isVerified) {
    const err = new Error("Primero verificá tu correo");
    err.status = 403;
    throw err;
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "2h" });
  return { token, user: { id: user._id, name: user.name, email: user.email } };
};