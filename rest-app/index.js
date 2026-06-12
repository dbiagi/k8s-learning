const express = require("express");
const port = process.env.PORT || 3000;
const app = express();

app.get("/", (req, res) => {
  console.log("hello world");
  res.json({ message: "Hello World!" });
});

app.get("/health", (req, res) => {
  console.log("checking health ... ");
  res.json({ status: "OK" });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
