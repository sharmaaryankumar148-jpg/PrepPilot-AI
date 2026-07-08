const mongoose = require("mongoose");

// tokens end up here on logout, so we can reject them even if they haven't expired yet
const revokedTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "Token is required to be added to the blacklist"]
    }
}, {
    timestamps: true
});

const revokedTokenModel = mongoose.model("blacklistTokens", revokedTokenSchema);

module.exports = revokedTokenModel;
