const express = require("express");
const mongoose = require("mongoose");

const {userRouter} = require ("./routes/user");
const {courseRouter} = require("./routes/course");
const {adminRouter} = require("./routes/admin")

const app = express();// here i create the instance of the http server.
app.use(express.json());

app.use("/api/v1/user",userRouter)
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/course",courseRouter)

async function main() {
    await mongoose.connect("mongodb+srv://admin:mflUjWCyy9UWvDPm@cluster0.dlycwvb.mongodb.net/coursera-app")
app.listen(3000);
console.log("listining on port 3000")
}
main()
