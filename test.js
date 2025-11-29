/**
 * Fichier de test pour démontrer l'utilisation des opérations MongoDB/Mongoose
 */

const {
  PersonModel,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
} = require('./index.js');

// Exemple d'utilisation de createAndSavePerson
console.log('Création et sauvegarde d\'une personne...');
createAndSavePerson((err, data) => {
  if (err) return console.error(err);
  console.log('Personne créée :', data);
  
  // Exemple d'utilisation de createManyPeople
  console.log('\nCréation de plusieurs personnes...');
  const arrayOfPeople = [
    { name: 'Mary', age: 30, favoriteFoods: ['Salad', 'Apples'] },
    { name: 'Bob', age: 35, favoriteFoods: ['Steak', 'Potatoes'] },
    { name: 'Alice', age: 28, favoriteFoods: ['Pasta', 'Garlic Bread'] }
  ];
  
  createManyPeople(arrayOfPeople, (err, data) => {
    if (err) return console.error(err);
    console.log('Plusieurs personnes créées :', data);
    
    // Exemple d'utilisation de findPeopleByName
    console.log('\nRecherche de personnes par nom...');
    findPeopleByName('Mary', (err, data) => {
      if (err) return console.error(err);
      console.log('Personnes trouvées par nom :', data);
    });
  });
});