//importation de modules

const express = require('express');
const mongoose = require('mongoose')
const userRouter = require('./router/userRouter')
const bookRouter = require('./router/bookRouter')

const app = express()
const port = 3000


app.use(express.json())//ordre important 

app.use(userRouter)

app.use(bookRouter)

app.listen(3000 , (err)=>{
    if (err){
        console.log(err);
    }else{
        console.log("vous etes connectés au serveur sur le port :" +port);    
    }
})

mongoose.connect("mongodb://localhost:27017/userManager")

