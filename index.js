const express=require("express")
const path=require("path")
const userRoute=require("./routes/user.js")
const mongoose=require("mongoose")

const app=express()
const PORT=8000;

mongoose.connect('mongodb://localhost:27017/blog')
.then(e=>console.log("mongodb is connected"))

app.set("view engine","ejs")
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({extended:false}))

app.get('/',(req,res)=>{
     return res.render("home")
})

app.use('/user',userRoute)

app.listen(PORT,()=>console.log(`server started at PORT: ${PORT}`));
