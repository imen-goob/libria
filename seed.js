// Remplit la base avec 24 livres et 1 compte de test :  npm run seed
// (attention : efface d'abord les collections users, products, orders)
require("dotenv").config();
const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const User=require("./models/user");
const Product=require("./models/product");
const Order=require("./models/order");

let s = 20261201; // aléatoire reproductible (stock)
const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);

// B(titre, auteur, catégorie, prix, année, pages, description)
const B = (title, author, category, price, publishedYear, pages, description) => ({
  title, author, category, price, publishedYear, pages, description,
  preview: `${description}\n\nChapitre 1 — Ouverture\n\nCet extrait gratuit te donne un aperçu du style et du rythme de « ${title} ». Installe-toi confortablement, ajuste la taille du texte et le thème de lecture, puis laisse-toi porter.\n\nChapitre 2 — Premiers pas\n\nLes premières pages posent le décor, présentent les personnages et les idées maîtresses. Chaque chapitre est découpé pour une lecture confortable sur écran, téléphone ou liseuse.`,
  stock: 40 + Math.floor(rnd() * 120),
});

const books = [
  B("Les Misérables", "Victor Hugo", "Roman", 19.9, 1862, 1488, "Jean Valjean, ancien forçat, tente de se reconstruire dans une France qui ne pardonne pas. Une fresque immense sur la justice, la misère et la rédemption."),
  B("L'Étranger", "Albert Camus", "Roman", 12.5, 1942, 186, "À Alger, Meursault enterre sa mère sans larmes puis commet un acte irréparable sous le soleil. Un récit sec et fascinant sur l'absurde."),
  B("Le Petit Prince", "Antoine de Saint-Exupéry", "Jeunesse", 9.9, 1943, 96, "Un aviateur en panne dans le désert rencontre un enfant venu d'une autre planète. Un conte poétique sur l'amitié et l'essentiel."),
  B("Madame Bovary", "Gustave Flaubert", "Roman", 11.9, 1857, 460, "Emma rêve d'une vie romanesque, bien loin de la province et de son mariage. Le roman réaliste par excellence."),
  B("Le Comte de Monte-Cristo", "Alexandre Dumas", "Aventure", 22.0, 1844, 1500, "Trahi et emprisonné, Edmond Dantès s'évade et prépare une vengeance minutieuse. Le grand roman d'aventures français."),
  B("Germinal", "Émile Zola", "Roman", 13.5, 1885, 592, "Dans le Nord, les mineurs se révoltent contre leurs conditions de vie. Un chef-d'œuvre naturaliste puissant."),
  B("Candide", "Voltaire", "Philosophie", 7.9, 1759, 144, "Candide traverse le monde en cherchant si « tout est pour le mieux ». Un conte philosophique plein d'ironie."),
  B("Les Fleurs du mal", "Charles Baudelaire", "Poésie", 8.9, 1857, 220, "Le recueil qui a bouleversé la poésie moderne : spleen, idéal, beauté et modernité."),
  B("Le Rouge et le Noir", "Stendhal", "Roman", 12.9, 1830, 560, "Julien Sorel, jeune ambitieux, tente de s'élever dans la société de la Restauration."),
  B("Notre-Dame de Paris", "Victor Hugo", "Roman", 14.5, 1831, 640, "Quasimodo, Esmeralda et Frollo s'affrontent dans le Paris médiéval autour de la célèbre cathédrale."),
  B("Vingt mille lieues sous les mers", "Jules Verne", "Science-fiction", 10.9, 1870, 480, "À bord du Nautilus, le capitaine Nemo entraîne ses invités dans les profondeurs des océans."),
  B("Voyage au centre de la Terre", "Jules Verne", "Science-fiction", 9.5, 1864, 320, "Un professeur et son neveu descendent dans un volcan islandais pour atteindre le cœur du globe."),
  B("Le Tour du monde en 80 jours", "Jules Verne", "Aventure", 8.5, 1872, 300, "Phileas Fogg parie qu'il peut faire le tour de la planète en quatre-vingts jours."),
  B("Les Trois Mousquetaires", "Alexandre Dumas", "Aventure", 15.5, 1844, 800, "D'Artagnan monte à Paris pour devenir mousquetaire et se lie avec Athos, Porthos et Aramis."),
  B("Arsène Lupin, gentleman-cambrioleur", "Maurice Leblanc", "Policier", 8.9, 1907, 260, "Les premières aventures du célèbre voleur élégant et de ses coups de génie."),
  B("Le Fantôme de l'Opéra", "Gaston Leroux", "Policier", 9.9, 1910, 380, "Un mystérieux fantôme hante l'Opéra de Paris et s'éprend d'une jeune cantatrice."),
  B("Discours de la méthode", "René Descartes", "Philosophie", 6.9, 1637, 120, "Le texte fondateur de la philosophie moderne : « je pense, donc je suis »."),
  B("Le Deuxième Sexe", "Simone de Beauvoir", "Philosophie", 16.9, 1949, 1000, "Une analyse fondatrice de la condition des femmes qui a marqué le féminisme."),
  B("Contes de Perrault", "Charles Perrault", "Jeunesse", 6.5, 1697, 110, "Cendrillon, Le Petit Chaperon rouge, La Belle au bois dormant : les contes qui ont traversé les siècles."),
  B("Alice au pays des merveilles", "Lewis Carroll", "Jeunesse", 7.5, 1865, 200, "Alice suit un lapin blanc et tombe dans un monde absurde et merveilleux."),
  B("Apprendre JavaScript moderne", "Équipe Libria", "Informatique", 24.9, 2025, 420, "Variables, fonctions, asynchronisme, modules : un guide pratique pour maîtriser JavaScript moderne."),
  B("Le guide MERN pas à pas", "Équipe Libria", "Informatique", 29.9, 2026, 380, "MongoDB, Express, React et Node : construis une application complète avec authentification et déploiement."),
  B("Atomic Habits (édition française)", "James Clear", "Développement personnel", 17.9, 2018, 320, "Une méthode concrète pour construire de bonnes habitudes et en finir avec les mauvaises, par petits pas."),
  B("L'Art de la guerre", "Sun Tzu", "Histoire", 5.9, -500, 90, "Le traité de stratégie le plus célèbre au monde, applicable bien au-delà du champ de bataille."),
];


const run=async()=>{
  await mongoose.connect(process.env.MONGO_URI);
  console.log("connecté à", mongoose.connection.name);
  await User.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});
  await Product.collection.dropIndexes().catch(()=>{});
  await User.create({name:"Lecteur", email:"lecteur@libria.com", password:await bcrypt.hash("Client123!",10)});
  await Product.insertMany(books);
  console.log(`✅ ${books.length} livres créés`);
  console.log("Compte de test :  lecteur@libria.com / Client123!");
  await mongoose.disconnect();
};
run().catch((e)=>{console.log(e); process.exit(1)});
