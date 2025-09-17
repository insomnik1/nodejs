const ingredientModel = require("../models/ingredientModel")

const ingredientRouter = require("express").Router()

ingredientRouter.get('/ingredients' , async (req,res)=>{
    try {
        const ingredients = await ingredientModel.find()
        res.json(ingredients)
    } catch (error) {
        res.json(error.message)
    }
})

ingredientRouter.post('/ingredients', async (req, res)=>{
    const ingredient = new ingredientModel({
        name: req.body.name
    })
    try {
        const newIngredient = await ingredient.save()
        res.json(newIngredient)
    } catch (error) {
        res.json(error.message)
    }
})

module.exports = ingredientRouter
    