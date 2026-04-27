require("dotenv").config({ path: "./.env" });

const connect = require("./connect.js");
const express = require("express");
const cors = require("cors");

const authRoute = require("./routes/auth.js");
const usersRoute = require("./routes/usersRoute.js");
const eventsRoute = require("./routes/eventsRoute.js");
const postsRoute = require("./routes/postsRoute.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json({limit: "10mb"}));
app.use(express.urlencoded({extended: true, limit: "10mb"}));

app.use(authRoute);   // handles /api/login
app.use(usersRoute);  // handles /users CRUD
app.use(eventsRoute);
app.use(postsRoute);

connect.connectToServer();
app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});