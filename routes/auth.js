const jwt=require("jsonwebtoken");

const { userModel } = require("../db");
const {JWT_PASSWORD}=require("../config")

const {Router}=require("express")
const authRouter=Router()








authRouter.post("/signup",async function(req,res){
  const email=req.body.email;
  const password=req.body.password;
  try{
    await userModel.create({
    email:email,
    password:password
  })

  res.json({
    message:"you are signed up as user"
  })
  }catch(err){
    console.log(err)
    res.json({
      message:"unable"
    })
  }
  
})





authRouter.post("/signin", async function(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  try {
    const user = await userModel.findOne({
      email: email,
      password: password
    });

    if (!user) {
      return res.status(400).json({
        message: "incorrect details"
      });
    }

    const token = jwt.sign({ id: user._id }, JWT_PASSWORD);

    res.json({
      token: token
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "eroor"
    });
  }
});



module.exports={
  authRouter:authRouter
}