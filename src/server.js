require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

connectDB()
  .then(() =>
    app.listen(process.env.PORT, () =>
      console.log("Servidor en puerto", process.env.PORT)
    )
  )
  .catch((err) => console.error("Error de conexión:", err.message));