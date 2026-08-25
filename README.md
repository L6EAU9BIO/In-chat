# Instant' - L'app sans état

Jean-Philippe, entrepreneur ambitieux de Sassetot-le-Malgardé, a une idée de projet qu'il souhaite développer. Il souhaite promouvoir une communication simple, directe et installable à très bas prix.

Pour ce faire, il aimerait développer une application qui permettrait de communiquer simplement avec les gens qui sont sur le même réseau (sans passer par Internet, ni par un serveur distant coûteux à héberger).

Jean-Philippe vous contacte donc pour lui développer cette fameuse application.

## Visuel préparatoire

### Question 1

Initialisez un projet React et construisez une application dans laquelle l’utilisateur pourra renseigner son pseudo et son message. Ajoutez une partie centrale qui permettra l’affichage des différents messages entrants.

### Question 2

Préparez votre application de sorte que chaque envoie de message génère une requête contenant le pseudo et le message de l’utilisateur.

### Question 3

Préparez l’application à envoyer une requête de mise à jour et à insérer les messages entrants dans le flux de la conversation.

Vous effectuerez par la suite cette requête toutes les deux secondes.

## Mécanique sans état

### Question 4

Initialisez une nouveau projet JS et importez Express.

Lancez votre serveur et vérifiez via une route par défaut que tout fonctionne bien.

### Question 5

Mettez en place une classe `Message` qui contiendra une propriété `message` et une propriété `pseudo`.

Vous préparerez ensuite une liste de message qui servira de base à notre application.

### Question 6

Nous allons faire en sorte que les messages disparaissent au bout d'un certain temps.

Mettez en place une fonction qui supprime le premier message de la liste toutes les 10 secondes.

### Question 7

Maintenant que votre architecture de message est prête, ajoutez toutes les routes nécessaires pour :

- ajouter une nouveau message
- récupérer la liste des messages

## Interface

### Question 8

Faites correspondre les deux parties de votre application et faites en sorte que tout fonctionne bien.

Si nécessaire, vous ajouterez le middleware Cors à votre backend.

```javascript
import cors from "cors";
app.use(cors());
```
