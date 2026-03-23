const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const articleRoutes = require('./routes/articleRoutes');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
app.use(cors());
app.use(express.json());

// CONFIG SWAGGER
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Mon Blog API',
      version: '1.0.0'
    },
    servers: [{ url: 'http://localhost:3000' }]
  },
  // ATTENTION : vérifie bien que tes fichiers sont dans src/routes/
  apis: ['./src/routes/*.js'] 
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// ROUTES
app.use('/api/articles', articleRoutes);

// LANCEMENT
sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log("✅ Serveur OK : http://localhost:3000/api-docs");
  });
}).catch(err => {
  console.error("❌ Erreur DB :", err);
});