# Point de contrôle MongoDB et Mongoose

Ce projet démontre diverses opérations MongoDB en utilisant Mongoose dans un environnement Node.js.

## Instructions d'installation

1. Assurez-vous que MongoDB est installé et en cours d'exécution sur votre système
2. Installez les dépendances :
   ```
   npm install
   ```

## Structure du projet

- `index.js` : Contient toutes les opérations MongoDB/Mongoose
- `test.js` : Démontre comment utiliser les fonctions
- `.env` : Stocke l'URI de connexion MongoDB
- `.gitignore` : Spécifie les fichiers à ignorer lors de l'envoi vers GitHub

## Opérations implémentées

1. **Installation et configuration**
   - Ajout de MongoDB et Mongoose au package.json
   - Stockage de l'URI MongoDB dans le fichier .env
   - Connexion à la base de données en utilisant Mongoose

2. **Création de schéma**
   - Création du schéma Person avec les champs nom (requis), âge et aliments préférés

3. **Opérations de base de données**
   - Créer et sauvegarder un enregistrement
   - Créer plusieurs enregistrements
   - Trouver des personnes par nom
   - Trouver une personne par préférence alimentaire
   - Trouver une personne par ID
   - Mettre à jour une personne en cherchant, modifiant, puis sauvegardant
   - Trouver et mettre à jour une personne
   - Supprimer une personne par ID
   - Supprimer plusieurs personnes
   - Enchaîner les assistants de recherche pour affiner les résultats

## Comment exécuter

1. Démarrez le service MongoDB sur votre machine
2. Exécutez le script de test :
   ```
   node test.js
   ```

## Fonctions disponibles

Toutes les fonctions suivent le modèle de rappel Node.js avec les paramètres `(err, data)` :

- `createAndSavePerson(done)` : Crée et sauvegarde une personne
- `createManyPeople(arrayOfPeople, done)` : Crée plusieurs personnes
- `findPeopleByName(personName, done)` : Trouve des personnes par nom
- `findOneByFood(food, done)` : Trouve une personne par préférence alimentaire
- `findPersonById(personId, done)` : Trouve une personne par ID
- `findEditThenSave(personId, done)` : Ajoute un hamburger aux aliments préférés de la personne
- `findAndUpdate(personName, done)` : Met à jour l'âge de la personne à 20
- `removeById(personId, done)` : Supprime une personne par ID
- `removeManyPeople(done)` : Supprime toutes les personnes nommées "Mary"
- `queryChain(done)` : Trouve les personnes qui aiment les burritos, trie par nom, limite à 2, et masque l'âge