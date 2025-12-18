require("dotenv").config();
const http = require("http");
const app = require("./app/App");
require("./config/dbConnect");
const PORT = process.env.PORT || 2020;

//server
const server = http.createServer(app);

server.listen(PORT, console.log(`Server is running on port ${PORT}`));

// mongodb+srv://susheel1921_db_user:Learn12345@schoolmanagmentsystem.oxaqasy.mongodb.net/
