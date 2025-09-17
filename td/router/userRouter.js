const userRouter = require('express').Router()

const userModel = require('../models/userModel')

userRouter.get("/users", async(req,res)=>{
    try{
        const users = await userModel.find();
        res.json(users)
    }catch(error){
        res.json(error.message)
    }
    
})

userRouter.post("/users" , async(req,res)=>{
    try {
        const data = req.body
        console.log(data);
        
        const user = new userModel({
            name: data.name, 
            age: data.age,
            email: data.email, 
            password: data.password
        })
        await user.save()
        res.json({
            message: "utilisateur creer avec succès",
            data: user

        })
        console.log(user);
        
    } catch (error) {
        res.send(error.message)
    }
})


//modif et maj  recherche req.params avec node
//recherche un book


module.exports = userRouter