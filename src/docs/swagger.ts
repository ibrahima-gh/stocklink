const swaggerDocument = {
  openapi: '3.1.0',
  info: {
    title: 'StockLink Pro API',
    version: '1.0.0',
    description:
      "API sécurisée pour la gestion des stocks de StockLink Pro. Authentification JWT, documentation Swagger et validations automatiques.",
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'Serveur de développement local',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          username: { type: 'string' },
          role: { type: 'string', enum: ['user', 'admin'] },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          token: { type: 'string' },
          user: { $ref: '#/components/schemas/User' },
        },
      },
      Product: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          name: { type: 'string' },
          sku: { type: ['string', 'null'] },
          description: { type: ['string', 'null'] },
          stock: { type: 'integer' },
        },
      },
      Warehouse: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          name: { type: 'string' },
          address: { type: ['string', 'null'] },
        },
      },
      Location: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          warehouse_id: { type: 'integer' },
          name: { type: 'string' },
          description: { type: ['string', 'null'] },
        },
      },
      Movement: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          product_id: { type: 'integer' },
          movement_type: { type: 'string', enum: ['IN', 'OUT'] },
          quantity: { type: 'integer' },
          warehouse_id: { type: ['integer', 'null'] },
          location_id: { type: ['integer', 'null'] },
          note: { type: ['string', 'null'] },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        tags: ['Monitoring'],
        summary: "Statut de l'API",
        responses: {
          200: {
            description: 'API opérationnelle',
          },
        },
      },
    },
    '/auth/register': {
      post: {
        tags: ['Authentification'],
        summary: "Créer un nouvel utilisateur",
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                  username: { type: 'string' },
                  password: { type: 'string' },
                  role: { type: 'string', enum: ['user', 'admin'] },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Utilisateur créé',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user: { $ref: '#/components/schemas/User' },
                  },
                },
              },
            },
          },
          409: {
            description: "Nom d'utilisateur déjà utilisé",
          },
        },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Authentification'],
        summary: "Authentifier un utilisateur",
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                  username: { type: 'string' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Connexion réussie',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' },
              },
            },
          },
          401: { description: 'Identifiants invalides' },
        },
      },
    },
    '/products': {
      get: {
        tags: ['Produits'],
        summary: 'Lister les produits',
        responses: {
          200: {
            description: 'Liste des produits',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    products: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Product' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Produits'],
        summary: 'Créer un produit',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  sku: { type: 'string' },
                  description: { type: 'string' },
                  stock: { type: 'integer' },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Produit créé',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    product: { $ref: '#/components/schemas/Product' },
                  },
                },
              },
            },
          },
          401: { description: 'Non authentifié' },
        },
      },
    },
    '/products/{id}': {
      get: {
        tags: ['Produits'],
        summary: 'Consulter un produit',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        responses: {
          200: { description: 'Produit' },
          404: { description: 'Produit introuvable' },
        },
      },
      put: {
        tags: ['Produits'],
        summary: 'Mettre à jour un produit',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Product' },
            },
          },
        },
        responses: {
          200: { description: 'Produit mis à jour' },
          401: { description: 'Non authentifié' },
          404: { description: 'Produit introuvable' },
        },
      },
      delete: {
        tags: ['Produits'],
        summary: 'Supprimer un produit',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        responses: {
          204: { description: 'Produit supprimé' },
          401: { description: 'Non authentifié' },
          403: { description: 'Rôle administrateur requis' },
        },
      },
    },
    '/movements': {
      get: {
        tags: ['Mouvements'],
        summary: 'Lister les mouvements de stock',
        responses: {
          200: {
            description: 'Liste des mouvements',
          },
        },
      },
      post: {
        tags: ['Mouvements'],
        summary: 'Créer un mouvement de stock',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['productId', 'movementType', 'quantity'],
                properties: {
                  productId: { type: 'integer' },
                  movementType: { type: 'string', enum: ['IN', 'OUT'] },
                  quantity: { type: 'integer' },
                  warehouseId: { type: 'integer' },
                  locationId: { type: 'integer' },
                  note: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Mouvement créé' },
          400: { description: 'Stock insuffisant ou données invalides' },
        },
      },
    },
    '/warehouses': {
      get: {
        tags: ['Entrepôts'],
        summary: 'Lister les entrepôts',
        responses: {
          200: { description: 'Liste des entrepôts' },
        },
      },
      post: {
        tags: ['Entrepôts'],
        summary: 'Créer un entrepôt',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  address: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Entrepôt créé' },
        },
      },
    },
    '/warehouses/{id}/locations': {
      get: {
        tags: ['Entrepôts'],
        summary: "Lister les localisations d'un entrepôt",
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Liste des localisations' },
          404: { description: 'Entrepôt introuvable' },
        },
      },
      post: {
        tags: ['Entrepôts'],
        summary: "Créer une localisation d'entrepôt",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Localisation créée' },
        },
      },
      put: {
        tags: ['Entrepôts'],
        summary: "Mettre à jour une localisation d'entrepôt",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['locationId'],
                properties: {
                  locationId: { type: 'integer' },
                  name: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Localisation mise à jour' },
          404: { description: 'Localisation ou entrepôt introuvable' },
        },
      },
    },
  },
  tags: [
    { name: 'Authentification' },
    { name: 'Produits' },
    { name: 'Mouvements' },
    { name: 'Entrepôts' },
    { name: 'Monitoring' },
  ],
} satisfies Record<string, unknown>;

export default swaggerDocument;

