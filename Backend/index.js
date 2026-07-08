// entry point - loads env vars, connects to mongo, then boots the express app
require("dotenv").config();
const app = require("./src/expressApp");
const connectDatabase = require("./src/config/database");

connectDatabase();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server running successfully on PORT ${PORT}`);
});
