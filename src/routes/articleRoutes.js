const express = require('express');
const router = express.Router();
const articleCtrl = require('../controllers/articleController');

/**
 * @swagger
 * /api/articles:
 *   get:
 *     summary: Liste tous les articles
 *     responses:
 *       200:
 *         description: Succès
 *   post:
 *     summary: Créer un article
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               content:
 *                 type: string
 *               auteur:
 *                 type: string
 *               categorie:
 *                 type: string
 *               tags:
 *                 type: string
 *     responses:
 *       201:
 *         description: Créé
 */
router.get('/', articleCtrl.getAllArticles);
router.post('/', articleCtrl.createArticle);

/**
 * @swagger
 * /api/articles/search:
 *   get:
 *     summary: Rechercher un article (?query=...)
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/search', articleCtrl.searchArticles);

/**
 * @swagger
 * /api/articles/{id}:
 *   get:
 *     summary: Voir un article par ID
 *   put:
 *     summary: Modifier un article
 *   delete:
 *     summary: Supprimer un article
 */
router.get('/:id', articleCtrl.getArticleById);
router.put('/:id', articleCtrl.updateArticle);
router.delete('/:id', articleCtrl.deleteArticle);

module.exports = router;