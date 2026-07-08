const mongoose = require("mongoose");

// a registered user - password is stored hashed, never in plain text
const accountSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: [true, "username already exists"]
    },
    email: {
        type: String,
        required: true,
        unique: [true, "Account with this email already exists"]
    },
    password: {
        type: String,
        required: true,
    }
});

const accountModel = mongoose.model("User", accountSchema);
module.exports = accountModel;
