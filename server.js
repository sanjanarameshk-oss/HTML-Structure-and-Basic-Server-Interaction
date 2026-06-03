const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", (req, res) => {
  const username = req.body.username;

  res.send(`
    <html>
      <head>
        <title>Result</title>
      </head>
      <body>
        <h1>Hello, ${username}!</h1>
        <a href="/">Go Back</a>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});