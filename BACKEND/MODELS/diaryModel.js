const mongoose=require('mongoose')

const diarySchema=mongoose.Schema({
    createdOn:
    {
        type:String,
        required:true,
       
    },
    content:{
        required:true,
        type:String,
         minLength:50
    },
     lesson:{
        required:true,
        type:String,
        minLength:10,
    },
    gratitude:{
        required:true,
        type:String
    },
    user:
    {
        required:true,
        type:String
    }
})

diarySchema.index(
    { user: 1, createdOn: 1 },
    { unique: true }
)

const Diary=mongoose.model('diary',diarySchema)
module.exports=Diary