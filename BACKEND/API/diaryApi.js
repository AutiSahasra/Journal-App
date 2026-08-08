const Diary=require('../MODELS/diaryModel.js')
const mongoose=require('mongoose')
const exp=require('express')
const verify=require('../MIDDLEWARES/verifyToken.js')
const User = require('../MODELS/userModel.js')

const diaryApp=exp.Router()
//REST API OF DIARY

//to get all pages
diaryApp.get('/diaries',verify,async(req,res)=>{
    try{
        const allPages=await Diary.find({user:req.user})
        if(!allPages.length)
        {
            res.send({message:"No pages found!"})
        }
        else
        {
            res.send({message:"fetched pages successfully!", payload:allPages})
        }
    }
    catch(err)
    {   
     res.send({message:"ERROR!"})}
})
//to write a page
diaryApp.post('/diary',verify,async(req,res)=>{
    try{
    const page=req.body
    const newPage= new Diary({...req.body,user:req.user})
    await newPage.save()
    res.send({message:"new page added!"})
    }
    catch(err)
    {   
        if (err.code === 11000) {

            return res.send({
                message: "You have already written a diary for this day!"
            })
        }
        res.send({message:"ERROR!",error: err.message})
    }
})
//to get a single page
diaryApp.get('/diary/:_id',verify,async(req,res)=>{
    const id=req.params._id
    try{
    const userDetails= await Diary.findOne({_id:id})
    res.send({message:"fetched details!",payload:userDetails})
    }
    catch(e)
    {
        res.send({message:e.message})
    }
})
//to update a page
diaryApp.put('/diary/:_id',verify,async(req,res)=>{
    const id=req.params._id
    try{
    const newUser= req.body
    const userDetails= await Diary.findOne({_id:id,
            user: req.user})

        if (!userDetails) {
            return res.send({
                message: "Diary not found!"
            })
        }

    userDetails.content = req.body.content
    userDetails.lesson = req.body.lesson
    userDetails.gratitude = req.body.gratitude

    await userDetails.save()

    res.send({message:"updated successfully!",payload:userDetails})
    }
    catch(e)
    {
        res.send({message:e.message})
    }
})

//to delete a page
diaryApp.delete('/diary/:_id',verify,async(req,res)=>{
    const id=req.params._id
    const userDetails= await Diary.findOne({_id:id,
            user: req.user})

        if (!userDetails) {
            return res.send({
                message: "Diary not found!"
            })
        }
    try{
        await Diary.deleteOne({_id:id,
            user: req.user})
        res.send({message:"Deleted Successful!", payload:userDetails})
    }
    catch(e)
    {
        res.send({message:e.message})
    }

})


module.exports=diaryApp