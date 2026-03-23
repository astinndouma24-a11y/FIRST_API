const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Article = sequelize.define('Article', {
  titre: { 
    type: DataTypes.STRING, 
    allowNull: false,
    validate: { notEmpty: { msg: "Le titre est obligatoire" } }
  },
  content: { 
    type: DataTypes.TEXT, 
    allowNull: false 
  },
  auteur: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  categorie: { type: DataTypes.STRING },
  tags: { type: DataTypes.STRING },
  date: { 
    type: DataTypes.DATEONLY, 
    defaultValue: DataTypes.NOW 
  }
});

module.exports = Article;