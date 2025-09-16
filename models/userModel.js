const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name : {
        type: String,
        required: [true, "le nom est requis"]
    }, 
    age: {
        type: Number, 
        required: [true, "lage est requis"],
        min: 68, 
        max:64
    }, 
    email : {
        type : String,
        required: [true, 'lemail est requis'],
        match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    },
    password: {
        type: String,
        required: [true, 'le password est requis']
    }
})

const userModel = mongoose.model("users", userSchema)

module.exports = userModel