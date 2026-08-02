const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");

const env = require("dotenv");
const db = require("./Config/db");


const auth = require("./Routes/v1/auth.routes")
const admin = require("./Routes/v1/admin.routes")
const user = require("./Routes/v1/user.routes")

env.config();
const app = express();
app.use(express.json());
app.use(express.text());

// Swagger UI setup
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/v1/auth/", auth)
app.use("/v1/admin", admin)
app.use("/v1/user", user)

try {
  app.listen(process.env.PORT);
  db.query("select 1");
} catch (error) {
  console.log(error);
}
