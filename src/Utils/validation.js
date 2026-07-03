const validator = require("validator");

const validateSignUpData = (req)=>{
    const {firstName, lastName, emailId, password}= req.body;

    if(!firstName || !lastName){
        throw new Error("name is not valid")
    }
    else if (!validator.isEmail(emailId)){
        throw new Error("Email is not valid")
    }
     else if (!validator.isStrongPassword(password)){
        throw new Error("Please enter strong password")
    }
}
const validateEditProfileData = (req) => {
    const allowedEditFields= ["firstName","lastName","password","gender","about","skills","photoURL"];
    const isAllowed = Object.keys(req.body).every((field)=>allowedEditFields.includes(field));
    return isAllowed;

}

module .exports ={validateSignUpData,validateEditProfileData};