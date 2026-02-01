
const express = require("express");
const cors = require("cors");

const db = require("./utils/db-connection");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/* Routes */
app.use(userRoutes);

/* DB sync + server start */
db.sync({ force: true })
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is connected");
    });
  })
  .catch((err) => {
    console.log(err);
  });
