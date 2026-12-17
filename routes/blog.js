const {Router}=require("express")
const blog=require("../models/blog")
const router = require("./user")
const multer=require("multer")
const path=require("path")
const Blog=require("../models/blog")

const route=Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null,path.join(__dirname, "../public/uploads"));
  },
  filename: function (req, file, cb) {
    const fileName=`${Date.now()}-${file.originalname}`
    cb(null,fileName)
  }
})

const upload = multer({ storage})

router.get('/add-new',(req,res)=>{
    return res.render('addBlog',{
        user:req.user
    })
})

router.post('/',upload.single('coverImage'),async(req,res)=>{
    const {title,body}=req.body
    const blog= await Blog.create({
        title,
        body,
        createdBy:req.user._id,
        coverImage:`/uploads/${req.file.filename}`
    })
    return res.redirect(`/blog/${blog._id}`)
})

module.exports=router