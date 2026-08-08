const mongoose=require('mongoose')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')
const User=require('../MODELS/userModel.js')
const exp=require('express');

const userApp=exp.Router()
//REST API OF USERS

//registration route
userApp.post('/users',async(req,res)=>{
    const userObj=req.body
    let user=await User.findOne({name:userObj.name})
    if(user==null)
    {
        try
        {
            //hash pass
            let hashedpass=await bcrypt.hash(userObj.password,6)
            //replace pass with new pass
            userObj.password=hashedpass
            //creat doc
            let userDoc= new User(userObj)
            //add doc to collection
            await userDoc.save()
            //send response
            res.send({message:"Successfully registered!"})
        }
        catch(err)
        {
            res.send({message:"Unknown error, retry!"})
        }
    }
    else
    {
        res.send({message:"user already exist! Please login"})
    }
})
//login route 
userApp.post('/login',async(req,res)=>{
 //xtract body
 let user=req.body
 //see if username present
 const userExist= await User.findOne({name:user.name})
 //if not
 if(userExist==null)
 {
    res.send({message:"please register before login!"})
 }
 //if yes
 else
 {
 //check pass match
 let result= await bcrypt.compare(user.password,userExist.password)
 //if not
 if(result==null)
    res.send({message:"Incorrect password"})
 //if yes(jwt token creation)
  else{
    const token=jwt.sign({_id: userExist._id, name: userExist.name},'abcd',{expiresIn:'1d'})
    res.send({message:"Jwt token created",token:token,user:userExist.name})
  }
 }
})


module.exports=userApp