require('dotenv').config()
const express=require("express")
const path=require("path")
const userRoute=require("./routes/user.js")
const blogRoute=require("./routes/blog.js")
const mongoose=require("mongoose")
const cookieParser=require("cookie-parser")
const { checkForAuthenticationCookie } = require("./middlewares/authentication.js")
const Blog=require("./models/blog.js")

const app=express()
const PORT=process.env.PORT|| 8000;

mongoose.connect(process.env.MONGO_URL)
.then(e=>console.log("mongodb is connected"))

app.set("view engine","ejs")
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({extended:false}))
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"))
app.use(express.static(path.join(__dirname, "public")))

app.get('/',async (req,res)=>{
    const allBlogs= await Blog.find({});
     return res.render("home",{
        user:req.user,
        blogs:allBlogs
     })
})

app.use('/user',userRoute)
app.use('/blog',blogRoute)

app.listen(PORT,()=>console.log(`server started at PORT: ${PORT}`));
