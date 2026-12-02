const accountModel = require("../models/account.model");
const revokedTokenModel = require("../models/revokedToken.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// httpOnly: page javascript can't read the token (protects against XSS stealing it)
const cookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
};

// creates a new account, hashes the password before saving, and logs the user in
// (sets the auth cookie) right away so they don't have to sign in separately
async function registerAccount(req, res) {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please fill all the Enteries"
        });
    }

    const existingAccount = await accountModel.findOne({
        $or: [
            { username },
            { email },
        ]
    });

    if (existingAccount) {
        return res.status(400).json({
            message: "Account Already Exists with this email or username "
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const account = await accountModel.create({
        username,
        email,
        password: hash
    });

    const token = await jwt.sign(
        { id: account._id, username: account.username },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" }
    );

    res.cookie("token", token, cookieOptions);

    res.status(201).json({
        message: "User Registered Successfully",
        user: {
            id: account._id,
            username: account.username,
            email: account.email
        }
    });
}

// checks credentials and, if valid, hands back a fresh JWT cookie
async function loginAccount(req, res) {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    const account = await accountModel.findOne({ email });

    // same message for both cases so nobody can check which emails are registered
    if (!account || !(await bcrypt.compare(password, account.password))) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const token = await jwt.sign(
        { id: account._id, username: account.username },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" }
    );

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
        message: "User Loggedin Successfully",
        user: {
            id: account._id,
            username: account.username,
            email: account.email
        }
    });
}

// blacklists the current token so it can't be reused, then clears the cookie
async function logoutAccount(req, res) {

    const token = req.cookies.token;

    if (token) {
        await revokedTokenModel.create({ token });
    }

    res.clearCookie("token");

    res.status(200).json({
        message: "user logged out successfully"
    });
}

// returns the profile of whoever the auth middleware just verified
async function getCurrentAccount(req, res) {
    const account = await accountModel.findById(req.user.id);

    res.status(200).json({
        message: "User Fetched Successfully",
        user: {
            id: account._id,
            username: account.username,
            email: account.email
        }
    });
}

module.exports = { registerAccount, loginAccount, logoutAccount, getCurrentAccount };
