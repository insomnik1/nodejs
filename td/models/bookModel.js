const mongoose = require('mongoose')

const bookSchema = mongoose.Schema({

    title: {
        type: String,
        required: [true, "le titre est requis"],
        match: /^[\w\s\p{P}]+$/
    }, 
    author: {
        type: String,
        required: [true, "l auteur est requis"],
        match: /^[\w\s\p{P}]+$/

    }, 
    date: {
        type: Date, 
        required : [true, "la date de publication est requise"]
    }, 
    genre: {
        type: String,
        required: [true, "le genre est requis"]
    }
})

const bookModel = mongoose.model("books", bookSchema)


module.exports = bookModel