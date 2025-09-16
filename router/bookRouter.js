const bookRouter = require('express').Router()


bookRouter.get("/", (req,res)=>{

    res.send('salut tout le monde')
})

module.exports = bookRouter