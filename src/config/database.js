const mongoose = require("mongoose");


const connectDB = async () => {
    await mongoose.connect("mongodb+srv://kumariarjita07_db_user:YImTI3y6FfLfTd0E@devnode.jmt5vgv.mongodb.net/devTinder")
}


module.exports = connectDB;
