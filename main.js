const express = require("express");
const mongoose = require("mongoose");
const userSchema = require("./model/userSchema");
const testMiddleware = require("./middleware/testMiddleware");
const app = express();
const port = 3000;
app.use(express.json());
var jwt = require('jsonwebtoken');

//DB Connection

mongoose
  .connect(
    "mongodb+srv://mila:sadia@winterday.6gixk87.mongodb.net/?appName=winterday"
  )
  .then(() => console.log("Connected!"));

//
//DB

app.get("/", (req, res) => {
  res.send("Hello World!");
});

//send DB
app.post("/users", (req, res) => {
  const { name, email, password } = req.body;
  const token = jwt.sign({ id: email }, 'mila');
  const user = new userSchema({
    name: name,
    email: email,
    password: password,
    token: token,
  });
  user.save();
  res.send("Data Gachay");
  console.log(token);
  
});
//send DB

//See Data

app.get("/users", testMiddleware, async (req, res) => {
  const user = await userSchema.find({})
  res.send(user);
  res.send("Done");
});

//See Data

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
