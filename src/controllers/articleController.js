const Article = require('../models/article');
const { Op } = require('sequelize');

// LIRE TOUT
exports.getAllArticles = async (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    let filtres = {};
    if (categorie) filtres.categorie = categorie;
    if (auteur) filtres.auteur = auteur;
    if (date) filtres.date = date;

    const articles = await Article.findAll({ where: filtres });
    res.status(200).json({ articles: articles });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur lors de la récupération" });
  }
};

// CRÉER
exports.createArticle = async (req, res) => {
  try {
    if (!req.body.titre || !req.body.auteur) {
      return res.status(400).json({ error: "Le titre et l'auteur sont obligatoires" });
    }
    const article = await Article.create(req.body);
    res.status(201).json({ message: "Article créé", id: article.id, article });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// RECHERCHER
exports.searchArticles = async (req, res) => {
  try {
    const { query } = req.query;
    const articles = await Article.findAll({
      where: {
        [Op.or]: [
          { titre: { [Op.like]: `%${query}%` } },
          { content: { [Op.like]: `%${query}%` } }
        ]
      }
    });
    res.status(200).json({ articles });
  } catch (error) {
    res.status(500).json({ error: "Erreur recherche" });
  }
};

// LIRE UN SEUL
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// MODIFIER
exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    await article.update(req.body);
    res.status(200).json({ message: "Mis à jour", article });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// SUPPRIMER
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    await article.destroy();
    res.status(200).json({ message: "Supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};