const express = require("express");
const app = express();

const PORT = process.env.PORT || 8080;

// serve your static files
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});