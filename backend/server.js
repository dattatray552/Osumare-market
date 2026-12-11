// Entry point: only starts the server. All the app setup lives in src/app.js
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Tasks API is running on http://localhost:${PORT}`);
});
