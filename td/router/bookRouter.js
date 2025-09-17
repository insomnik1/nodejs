const bookModel = require("../models/bookModel");

const bookRouter = require("express").Router();

bookRouter.get("/", async (req, res) => {
  try {
    const books = await bookModel.find();
    res.json(books);
  } catch (error) {
    res.json(error.message);
  }
});

bookRouter.post("/books", async (req, res) => {
  try {
    const data = req.body;
    console.log(data);

    const book = new bookModel({
      title: data.title,
      author: data.author,
      date: data.date,
      genre: data.genre,
    });
    await book.save();
    res.json({
      message: "livre creer avec succès",
      data: book,
    });
    console.log(book);
  } catch (error) {
    res.send(error.message);
  }
});

bookRouter.put("/books/:id", async (req, res) => {
  try {
    const updateData = req.body;

    const updateBook = await bookModel.findByIdAndUpdate(req.params.id, updateData, {
    });

    res.json({
      message: "livre modifié avec succès",
      data: updateBook,
    });
  } catch (error) {
    res.json({ message: error.message });
  }
});

bookRouter.delete("/books/:id", async (req, res) => {
  try {
    const updateBook = await bookModel.findByIdAndDelete(req.params.id)

    res.json({
        message :"livre supprimé avec succès",
        data: updateBook
    })

  } catch (error) {
    res.json({ message: error.message })
  }
})

bookRouter.get("/books/:id", async (req,res)=>{
    try {

        const book = await bookModel.findById(req.params.id)
            res.json(book)


    } catch (error) {
        res.send(error.message)
    }
})

module.exports = bookRouter;
