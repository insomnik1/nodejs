const mongoose = require("mongoose");

const recetteSchema = mongoose.Schema({
  title: {
    type: String,
    required: [true, "le titre de la recette est requis"],
  },
  ingredients: [
    {
      ingredient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ingredient",
        required: [true, "les ingrédients de la recette sont requis"],
      },
      quantity: {
        type: String,
        required: [true, "La quantité est requise"],
      },
    },
  ],
  instruction: {
    type: String,
    required: [true, "les instructions de la recette sont requis"],
  },
  time: {
    type: Number,
    required: [true, "le temps de cuisson est requis"],
  },
  difficulty: {
    type: String,
    enum: ["facile", "moyen", "difficile"],
    required: [true, "la difficulté est requise"],
  },
  category: {
    type: String,
    enum: [
      "entrée",
      "plat",
      "dessert",
      "hors d oeuvre",
      "sauce",
      "collations",
      "bouchées",
      "cocktail",
    ],
    required: [true, "la catégorie est requise"],
  },
  description: {
    type: String,
  },
});

const recetteModel = mongoose.model("recette", recetteSchema);

module.exports = recetteModel;
