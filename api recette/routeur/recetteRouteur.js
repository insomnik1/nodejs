const recetteModel = require("../models/recetteModel")

const recetteRouter = require("express").Router()

recetteRouter.get("/", async (req,res)=>{
    try {
        const recette = await recetteModel.find()
        res.json(recette)
    } catch (error) {
        res.json(error.message)
    }
})

recetteRouter.post("/recettes", async (req,res)=>{
    try {
        const data = req.body
        console.log(data);

        const recette = new recetteModel({
            title : data.title,
            ingredients : data.ingredients,
            instruction : data.instruction,
            time : data.time,
            difficulty : data.difficulty,
            category : data.category
        })
        await recette.save()
        res.json({
            message: "recette créée avec succès !!! Bon appétit !!!",
            data : recette
        })
        console.log(recette);
        
    } catch (error) {
        console.log(error);
        
        res.send(error.message)
    }

})

module.exports = recetteRouter 