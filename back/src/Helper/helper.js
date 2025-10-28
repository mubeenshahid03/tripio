const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const ENV = require("./ENV/environment");
const moment = require("moment");
const path = require("path");

// hashing string / password
exports.hashString = (string) => {
    return bcrypt.hashSync(string, parseInt(ENV.SALT_ROUND));
};

// Match user password
exports.checkPassword = (string, hashString) => {
    return bcrypt.compareSync(string, hashString);
}

// Code Generation
exports.codeGenerator = () => {
    return Math.floor(100000 + Math.random() * 900000)
};

// generate jwt token
exports.generateAccessToken = (data, expire_at = "365d") => {
    return jwt.sign(data, ENV.TOKEN_SECRET, { expiresIn: expire_at });
};

// verify access token
exports.verifyAccessToken = async (token) => {
    return jwt.verify(token, ENV.TOKEN_SECRET, (err, decode) => {
        if (err) return 401
        else return decode;
    });
};

exports.checkExpiration = (expiryDate) => {
    const dbExpiryDate = moment(expiryDate);
    const currentDate = moment();
    return currentDate.isAfter(dbExpiryDate);
}

// generate random string
exports.generateRandomString = (length) => {
    const characters = ENV.TOKEN_SECRET;
    let randomString = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomString += characters.charAt(randomIndex);
    }

    return randomString;
}

exports.generateResetToken = (_id) => {
    const tokenLength = 100;
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';

    for (let i = 0; i < tokenLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        token += characters[randomIndex];
    }
    console.log(token);
    return token;
}

exports.cleanString = (input) => {
    const ext = path.extname(input);
    const name = path.basename(input, ext);
     const nameInLowerCase = name.toLowerCase();
    const nameWithoutSpecialChars = nameInLowerCase.replace(/[^a-z0-9_\- ]/g, "");
    const trimName = nameWithoutSpecialChars.trim();
    const cleanName = trimName.replace(/\s+/g, "-");
    return cleanName + ext;
};