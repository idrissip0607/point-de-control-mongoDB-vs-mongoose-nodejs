/**
 * Point de contrôle MongoDB et Mongoose
 * Ce fichier implémente toutes les opérations requises pour le point de contrôle
 */

// Importer les modules requis
const mongoose = require('mongoose');
require('dotenv').config();

// Se connecter à MongoDB
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Définir le schéma de Personne
const personSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  age: Number,
  favoriteFoods: [{
    type: String
  }]
});

// Créer le modèle de Personne
const Person = mongoose.model('Person', personSchema);

// Créer et sauvegarder un enregistrement de modèle
const createAndSavePerson = async (done) => {
  try {
    // Créer une nouvelle instance de personne
    const person = new Person({
      name: 'John Doe',
      age: 25,
      favoriteFoods: ['Pizza', 'Burger']
    });

    // Sauvegarder la personne dans la base de données
    const data = await person.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Créer plusieurs enregistrements avec model.create()
const createManyPeople = async (arrayOfPeople, done) => {
  try {
    const data = await Person.create(arrayOfPeople);
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Utiliser model.find() pour rechercher dans la base de données
const findPeopleByName = async (personName, done) => {
  try {
    const data = await Person.find({ name: personName });
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Utiliser model.findOne() pour retourner un seul document correspondant
const findOneByFood = async (food, done) => {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Utiliser model.findById() pour rechercher par _id
const findPersonById = async (personId, done) => {
  try {
    const data = await Person.findById(personId);
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Effectuer des mises à jour classiques en trouvant, modifiant, puis sauvegardant
const findEditThenSave = async (personId, done) => {
  try {
    const person = await Person.findById(personId);
    
    // Ajouter un hamburger aux aliments préférés
    person.favoriteFoods.push('hamburger');
    
    // Sauvegarder la personne mise à jour
    const data = await person.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Mettre à jour un document en utilisant model.findOneAndUpdate()
const findAndUpdate = async (personName, done) => {
  try {
    const data = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Supprimer un document en utilisant findByIdAndRemove
const removeById = async (personId, done) => {
  try {
    const data = await Person.findByIdAndRemove(personId);
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Supprimer plusieurs documents avec model.remove()
const removeManyPeople = async (done) => {
  try {
    const response = await Person.deleteMany({ name: 'Mary' });
    done(null, response);
  } catch (err) {
    done(err);
  }
};

// Enchaîner les assistants de recherche pour affiner les résultats de recherche
const queryChain = async (done) => {
  try {
    const data = await Person.find({ favoriteFoods: 'burritos' })
      .sort('name')
      .limit(2)
      .select('-age')
      .exec();
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Exporter toutes les fonctions
exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;