const express = require("express");


const { authUser } = require("./middlewares/auth");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/database");

const User = require("./models/user");


const app = express();

app.use(express.json());
app.use(cookieParser());
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");


app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);



connectDB().then(() => {
   console.log("connection established...");
   app.listen(3000, () => {
      console.log("server is listening on port 3000")

   })
}
)
   .catch((error) => { console.log("error occurred", error) });






