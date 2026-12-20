const express = require('express');
const path = require('node:path');
const router = require('./router');

const app = express();

const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

app.locals.messages = messages;

app.get("/", (req, res) => {

  res.render("index", { title: 'Mini Messageboard', messages: req.app.locals.messages});

});

app.use('/', router);

app.listen(port, () => {console.log(`Message board running at http://localhost:${port}`)});