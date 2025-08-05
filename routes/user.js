
// const express = require("express");
// const Router = express.Router;

const {Router} = require("express");
const {userModel,purchaseModel, courseModel} = require("../db");
const bcrypt = require("bcrypt");
const jwt  = require("jsonwebtoken");
const {JWT_USER_PASSWORD} = require ("../config");
const { userMiddleware } = require("../middleware/user");

const userRouter = Router();

userRouter.post("/signup", async function(req,res){
        const {email, password, firstName, lastName} = req.body;

        try{
            const hashedPassword = await bcrypt.hash(password,5)
           await userModel.create({
                email: email,
                password: hashedPassword,
                firstName: firstName,
                lastName: lastName
            })
            
            return res.json({
                message: "user signup succeeded "
            })

        }catch(e){
                    return res.status(400).json({
                            message: e.message
                        })

                }

    })

userRouter.post("/signin", async function(req,res){
    const {email, password} = req.body;
      //console.log("Signin request received:", { email, password });


    try{ 
    const user = await userModel.findOne({
        email:email
        //password:password
    });
        //console.log("User found:", user);

    if(!user){
              //console.log("❌ No user with that email.");

        return res.status(403).json({
            message:"Incorrect credentials"
        })
    }

    const userMatch = await bcrypt.compare(password,user.password)
        //console.log("Password match:", userMatch);

    if(!userMatch){
              //console.log("❌ Password does not match.");

        return res.status(403).json({message:"incorrect credentials"})
    }
    //create and return token
       const token =  jwt.sign({
            id: user._id.toString()
        },JWT_USER_PASSWORD);

           // console.log("✅ Token generated:", token);

        res.json({
            token:token
        })

    }catch(e){ 
            //console.error("🔥 Error during signin:", e);

            res.status(403).json({
                message: "internal server error"
            })
        }

        })

userRouter.get("/purchases",userMiddleware, async function(req,res){
       const userId = req.userId;

        const purchases = await purchaseModel.find({
                userId
            });

        let purchaseCourseIds = [];
        for(let i=0;i<purchases.length;i++){
            purchasedCourseIds.push(purchases[i].courseId)
        }

        const coursesData = await courseModel.find({
            _id:{ $in: purchasedCourseIds}
        })
            res.json({
               purchases,
               coursesData
            })

        })



module.exports = {
    userRouter: userRouter
}