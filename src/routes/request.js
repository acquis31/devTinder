const express = require("express");
const { authUser } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const requestRouter = express.Router();

requestRouter.post("/request/send/:status/:toUserId", authUser, async (req, res) => {

      try {
            const fromUserId = req.user._id;
            const toUserId = req.params.toUserId;
            const status = req.params.status;
            const allowedStatus = ["ignored", "interested"];

            if (!allowedStatus.includes(status)) {
                  return res.status(400).json({ message: "Invalid status" + status })
            }

            const toUser = await User.findById(toUserId);
            if(!toUser){
              return res.status(400).json({ message: "user does not exist"})    
            }

            const existingConnectionRequest = await ConnectionRequest.findOne(
                  {
                        $or: [{ fromUserId, toUserId }, { fromUserId: toUserId, toUserId: fromUserId }]
                  }
            )

            if(existingConnectionRequest){
                  return res.status(400).json({ message: "connection already exists"})
            }

            const connectionRequest = new ConnectionRequest({
                  fromUserId,
                  toUserId,
                  status
            })
            const data = await connectionRequest.save();


            res.json({ message: "connection request sent successfully", data });


      }
      catch (error) {
            res.status(400).send("Error:" + error.message);
      }



})

module.exports = requestRouter;