# 📚 Libria — Librairie en ligne de livres numériques

Projet MERN basé sur le zip du prof (`MERN-FIGL3`) : **même structure de dossiers, même style de code** (routes Express avec `try/catch`, Redux Toolkit avec `createAsyncThunk` + `extraReducers`, `Navbarr`, `Home`, `About`, `Contact`…).

## Fonctionnalités (partie client)
- Inscription et connexion (**bcrypt + JWT**), l'utilisateur reste connecté après un rafraîchissement
- Catalogue : **recherche**, **filtre par catégorie**, filtre par prix, tri, pagination
- Fiche d'un livre avec **extrait gratuit** (petite liseuse : taille du texte et thème)
- **Panier** (Redux, gardé dans le navigateur)
- **Validation de commande** (réservée aux utilisateurs connectés) + page de confirmation
- Pages **About** et **Contact**, mode sombre / clair, site adapté au téléphone

## Les 3 collections MongoDB
| Collection | Champs | Relations |
|---|---|---|
| `User` | name, email, password (haché) | — |
| `Product` (le livre) | title, author, price, category, description, preview, image, pages, publishedYear, stock | — |
| `Order` | user, products, total, status, date | `user` → User, `products` → Product (`populate`) |

Les livres sont ajoutés à la base avec `npm run seed` (24 livres). Il n'y a pas d'espace admin.

## Lancer le projet
1. Installer : `npm install`, puis `cd client` et `npm install`
2. Créer le fichier **`.env`** (copie de `.env.example`) avec ton lien MongoDB Atlas :
   ```
   PORT=5000
   CLIENT_URL=http://localhost:5173
   MONGO_URI=mongodb+srv://UTILISATEUR:MOTDEPASSE@cluster0.xxxxx.mongodb.net/libria?retryWrites=true&w=majority
   JWT_SECRET=une-longue-phrase-secrete
   ```
3. Remplir la base : `npm run seed`
4. Démarrer : `npm start` → site sur http://localhost:5173, API sur http://localhost:5000

**Compte de test** : `lecteur@libria.com` / `Client123!` (ou crée ton propre compte).

## Structure (comme le zip du prof)
```
libria/
├─ server.js  connect_db.js  seed.js  .env
├─ middleware/isAuth.js          (vérifie le token JWT)
├─ models/    user.js  product.js  order.js
├─ routes/    user.js  product.js  order.js
└─ client/src/
   ├─ api.js
   ├─ redux/        userSlice  productSlice  cartSlice  orderSlice  uiSlice  store
   └─ components/   Navbarr Home Books BookCard BookDetail Cart Auth OrderSuccess About Contact …
```

## Les routes de l'API
| Méthode | Route | Rôle | Protégée |
|---|---|---|---|
| POST | `/user/register` | inscription | non |
| POST | `/user/login` | connexion | non |
| GET | `/user/current` | utilisateur connecté | oui (isAuth) |
| GET | `/product` | tous les livres | non |
| GET | `/product/:id` | un livre | non |
| POST | `/order/add` | valider la commande | oui (isAuth) |

## Comment ça marche (pour expliquer au prof)
**Inscription** : le back vérifie les champs, **hache le mot de passe (`bcrypt.hash`)**, enregistre l'utilisateur, crée un **token JWT** (`jwt.sign`) et le renvoie. Le front le garde dans `localStorage`.

**Connexion** : le back cherche l'email puis compare avec `bcrypt.compare`. Si c'est bon, il renvoie un token.

**Route protégée** : le front envoie le token dans le header `authorization`. Le middleware **`isAuth`** fait `jwt.verify`, retrouve l'utilisateur et le met dans `req.user`.

**Rester connecté** : au démarrage, `App.jsx` appelle `getcurrent` (route `/user/current`) si un token existe.

**Panier** : `cartSlice` (Redux) avec `addtocart`, `removefromcart`, `clearcart`, sauvegardé dans `localStorage`.

**Commande** : le front envoie **seulement les ids** des livres. Le back relit les livres dans la base, **calcule lui-même le total** (le client ne peut pas modifier un prix), diminue le stock et enregistre la commande. Il renvoie la commande avec **`populate("products")`** : les ids sont remplacés par les vrais livres pour la page de confirmation.

**Recherche et filtres** : faits dans React avec `.filter()` et `.sort()` sur la liste de livres stockée dans Redux.

## Questions possibles et réponses courtes
- **Pourquoi hacher le mot de passe ?** Pour ne jamais le stocker en clair : si la base fuit, les mots de passe restent protégés.
- **À quoi sert le JWT ?** C'est la preuve que l'utilisateur est connecté. Le serveur ne garde pas de session : il vérifie la signature du token à chaque requête.
- **À quoi sert le middleware `isAuth` ?** À bloquer l'accès aux routes si l'utilisateur n'est pas connecté.
- **À quoi sert `populate` ?** À remplacer un id (référence) par le document complet d'une autre collection.
- **Pourquoi Redux ?** Pour partager l'état (utilisateur connecté, catalogue, panier) entre tous les composants.
- **Pourquoi le fichier `.env` ?** Pour ne pas écrire le mot de passe de la base dans le code (et ne pas le mettre sur GitHub).
- **Pourquoi le prix est-il relu côté serveur ?** Pour qu'un client ne puisse pas modifier le prix dans sa requête.

## Dépannage
- *« Impossible de charger les livres »* : le back n'est pas lancé, ou `MONGO_URI` est faux (regarde le terminal).
- *Connexion Atlas refusée* : dans Atlas → Network Access, autorise `0.0.0.0/0`.
