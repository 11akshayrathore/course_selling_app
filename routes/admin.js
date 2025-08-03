const {Router} = require("express");
const adminRouter = Router();
const {adminModel} = require("../db")
const bcrypt = require("bcrypt");
const jwt  = require("jsonwebtoken");
const JWT_ADMIN_PASSWORD = "ADMINP123"

//bcrypt, zod, jsonwebtoken
//bcrypt – Hash a password
//zod – Parse and validate an object.
//jsonwebtoken – Sign a JWT:



    adminRouter.post("/signup",async function(req,res){
        //const{email, password, firstName, lastName} = req.body;
            const {email, password, firstName, lastName} = req.body;

        try{
            const hashedPassword = await bcrypt.hash(password,5)
           await adminModel.create({
                email: email,
                password: hashedPassword,
                firstName: firstName,
                lastName: lastName
            })
            
            return res.json({
                message: "Admin user signup succeeded "
            })

        }catch(e){
                    return res.status(400).json({
                            message: e.message
                        })

                }
           
        })

adminRouter.post("/signin", async function(req,res){
           const { email, password } = req.body;
          // console.log("signin request from",{email,password})

    try {
        const admin = await adminModel.findOne({ email });
        
        if (!admin) {
        //console.log("❌ No user with that email.");

        return res.status(403).json({ message: "Incorrect credentials" });
        }

        const adminMatch = await bcrypt.compare(password, admin.password);

        if (!adminMatch) {
        //console.log("❌ password not match.");

        return res.status(403).json({ message: "Incorrect credentials" });
        }

        const token = jwt.sign(
        { id: admin._id.toString() },
        JWT_ADMIN_PASSWORD,
        );

        return res.json({ token });

    } catch (e) {
        return res.status(500).json({ message: "Internal server error" });
    } 

    })


        //admin can create a course
     adminRouter.post("/course",function(req,res){ 
            res.json({
                message: "admin user course create endpoint "
            })

        })

   
        //admin can make the changes in the course
     adminRouter.put("/course",function(req,res){
            res.json({
                message: "admin user changes endpoint "
            })

        })

        
     adminRouter.get("/course/bulk",function(req,res){
            res.json({
                message: "admin user see bulk-course endpoint "
            })

        })

module.exports = {
    adminRouter : adminRouter
}


        