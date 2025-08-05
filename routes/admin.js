const {Router} = require("express");
const adminRouter = Router();
const {adminModel, courseModel} = require("../db")
const bcrypt = require("bcrypt");
const jwt  = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD } = require("../config");
const { adminMiddleware } = require("../middleware/admin");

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
adminRouter.post("/course",adminMiddleware,async function(req,res){ 
        const adminId = req.userId;

        const{title, description, imageUrl, price} = req.body;

       const course = await courseModel.create({
            title:title,
            description:description,
            imageUrl:imageUrl,
            price:price,
            creatorId: adminId})

            res.json({
                message: "course created ",
                courseId: course._id
            })

        })

   
        //admin can make the changes in the course
adminRouter.put("/course",adminMiddleware, async function(req,res){

         const adminId = req.userId;

        const{title, description, imageUrl, price, courseId } = req.body;


       const course = await courseModel.updateOne({
        _id: courseId,
        creatorId: adminId
        }, {
            title:title,
            description:description,
            imageUrl:imageUrl,
            price:price,
            })

            res.json({
                message: "course updated ",
                courseId: course._id
            })

           

        })

        
adminRouter.get("/course/bulk",adminMiddleware, async function(req,res){

        const adminId = req.userId;

         const courses = await courseModel.find({
            creatorId: adminId
        });

            res.json({
                message: "course updated ",
                courses
            })
        })

module.exports = {
    adminRouter : adminRouter
}


        