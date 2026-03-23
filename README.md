# FIRST_API - Blog Backend

Cette API REST permet de gérer les articles d'un blog simple. Développée avec Node.js, Express et Sequelize (SQLite).

## 🚀 Installation et Lancement

# FIRST_API - Gestion de Blog

## Installation
1. `npm install`
2. `npm run dev`

## Endpoints
- **POST** `/api/articles` : Créer
- **GET** `/api/articles` : Voir tout (Filtres dispos : `categorie`, `auteur`, `date`)
- **GET** `/api/articles/:id` : Voir un article
- **PUT** `/api/articles/:id` : Modifier
- **DELETE** `/api/articles/:id` : Supprimer
- **GET** `/api/articles/search?query=mot` : Rechercher

Documentation Swagger : http://localhost:3000/api-docs