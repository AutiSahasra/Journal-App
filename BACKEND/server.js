const exp=require('express')
const mongoose=require('mongoose')
const app=exp();
const userApp=require('./API/userApi.js')
const diaryApp=require('./API/diaryApi.js')
const cors = require('cors')

const port=8080
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
mongoose.connect('mongodb://localhost:27017/journal')
.then(
    ()=>{
    console.log('database connected!');
    app.listen(port,()=>{
        console.log('http server listening on 8080');
    })
    }
)
.catch(()=>{console.log('error in connecting to DB')})

app.use(exp.json());//body parser middleware

app.use('/user-api',userApp)
app.use('/diary-api',diaryApp)


