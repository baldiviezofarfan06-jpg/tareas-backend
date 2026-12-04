module.exports = (item) => {
  if (!item) {
    const err = new Error("No encontrado");
    err.status = 404;
    throw err;
  }
  return item;
};