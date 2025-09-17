const express = require('express');
const mongoose = require('mongoose')

const recetteRouteur = require('./routeur/recetteRouteur.js')
const ingredientRouteur = require('./routeur/ingredientRouteur.js')


const app = express()
const port = 3000

require("dotenv").config()


app.use(express.json())

app.use(recetteRouteur)
app.use(ingredientRouteur)

app.listen(3000 , (err)=>{
    if (err){
        console.log(err);
    }else{
        console.log("vous etes connectés au serveur sur le port :" +port);    
    }
})

mongoose.connect("mongodb://localhost:27017/recette")
