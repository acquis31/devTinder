const express = require("express");
const profileRouter= express.Router();
const {authUser} = require("../middlewares/auth");
const {validateEditProfileData}= require("../Utils/validation")

profileRouter.get("/profile/view",authUser, async (req, res) => {
   try {
      

      const user = req.user;
      res.send(user);



   }
   catch (error) {
      res.status(400).send("ERROR: " + error.message)
   }
})
profileRouter.patch("/profile/edit", authUser, async(req,res)=>{
    try{
        if(!validateEditProfileData){
           throw new Error ("Invalid Edit Request")

        }
        const loggedInUser = req.user;
         Object.keys(req.body).forEach((key)=>(loggedInUser[key]=req.body[key]));

         await loggedInUser.save();
         res.send(`${loggedInUser.firstName}`+" your profile has been updated succefully")
    }
    catch(error){
        res.status(400).send("Error:" + error.message)
    }
})

module.exports = profileRouter;