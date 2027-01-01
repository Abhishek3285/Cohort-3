const dotenv = require("dotenv");
dotenv.config();
const app = require("./src/app");

let port  = process.env.port || 5000
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
