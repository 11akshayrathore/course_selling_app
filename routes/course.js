const{Router} = require("express");
const { userMiddleware } = require("../middleware/user");
const { purchaseModel, courseModel } = require("../db");
const courseRouter = Router();

    courseRouter.post("/purchase",userMiddleware,async function(req,res){
                //you would expect the user to pay you money
                //you can also check that if user has already bought it, avoid buying twice the same course

            const userId = req.userId;
            const courseId = req.body.courseId;

            await purchaseModel.create({
                userId,
                courseId
            })
         res.json({
            //ideally there should be the course content field in the database, called course-content
                message: "You have succesfully bought the course  " 
            })
         })


    courseRouter.get("/preview",async function(req,res){
        const courses = await courseModel.find({});
        
        res.json({
            //it will give the user all the couses that are currently exists
            courses
        })
    })



module.exports = {
    courseRouter: courseRouter
}