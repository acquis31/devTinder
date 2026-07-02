const express = require("express");
const bcrypt = require("bcrypt");
const connectDB = require("./config/database");

const User = require("./models/user");
const { validateSignUpData } = require("./Utils/validation")

const app = express();

app.use(express.json());




app.post("/signup", async (req, res) => {
   try {
      validateSignUpData(req);
      const { firstName, lastName, emailId, password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      const user = new User({ firstName, lastName, emailId, password: passwordHash });

      await user.save();
      res.send("user added successfully !")

   }
   catch (error) {
      res.status(400).send("user not added " + error.message)
   }

})
app.post("/login", async (req, res) => {
   try {

      const { emailId, password } = req.body;
      const user = await User.findOne({ emailId: emailId });
      if (!user) {
         throw new Error("Invalid Credential")
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (isPasswordValid) {
         res.send("Login Successful!!")
      }
      else {
         throw new Error("Invalid Credential")
      }





   }
   catch (error) {
      res.status(400).send("ERROR: " + error.message)
   }

})
app.get("/user", async (req, res) => {
   const userEmail = req.body.emailId;


   try {
      const users = await User.find({ emailId: userEmail })

      if (users.length === 0) {
         res.status(404).send("user not found !")
      }
      else {
         res.send(users)
      }


   }
   catch (error) {
      res.status(400).send("Something went wrong " + error.message)
   }

})

app.get("/feed", async (req, res) => {
   try {
      const user = await User.find({});
      res.send(user)
   }
   catch (error) {
      res.status(400).send("Something went wrong " + error.message)

   }
}

)
app.delete("/user", async (req, res) => {
   const userId = req.body.userId;
   try {
      const user = await User.findByIdAndDelete(userId);
      res.send("user deleted successfully.")
   }
   catch (error) {
      res.status(400).send("Something went wrong " + error.message)

   }
}

)
app.patch("/user/:userId", async (req, res) => {
   const userId = req.params?.userId;
   const data = req.body;


   try {

      const ALLOWED_UPDATES = ["gender", "age", "photoURL", "about", "skills"];

      const isUpdateAllowed = Object.keys(data).every((k) => ALLOWED_UPDATES.includes(k));

      if (!isUpdateAllowed) {
         throw new Error("update not allowed")
      }
      const user = await User.findByIdAndUpdate(userId, data, { runValidators: true });
      res.send("user updated successfully.")
   }
   catch (error) {
      res.status(400).send("Something went wrong " + error.message)

   }
}

)




connectDB().then(() => {
   console.log("connection established...");
   app.listen(3000, () => {
      console.log("server is listening on port 3000")

   })
}
)
   .catch((error) => { console.log("error occurred", error) });






