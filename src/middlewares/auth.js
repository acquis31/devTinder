const User  = require("../models/user");
const jwt = require("jsonwebtoken");




const authUser = async (req, res, next) => {
    try {
        // read the token from the req cookie
        const { token } = req.cookies;
        if (!token) {
            throw new Error("token is not valid")
        }
        // validate the token
        decodedObj = await jwt.verify(token, "DEVtinder@123");
        const { _id } = decodedObj;
        // find the user name
        const user = await User.findById(_id);
        if (!user) {
            throw new Error("user not found")
        }
req.user = user;
        next()
    }
    catch (error) {
        res.status(400).send("ERROR:" + error.message)
    }


}

module.exports = { authUser };