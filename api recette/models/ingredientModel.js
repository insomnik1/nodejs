const mongoose = require('mongoose')

const ingredientSchema = mongoose.Schema({

    name: {
        type: String, 
        required: [true, "les ingrédients sont requis"]
    }
})

const ingredientModel = mongoose.model('ingredient', ingredientSchema)

module.exports = ingredientModel