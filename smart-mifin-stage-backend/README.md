# SMARTMIFIN Backend API

![Java](https://img.shields.io/badge/Java-17%2B-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![WEBGRAM](https://img.shields.io/badge/Dev-WEBGRAM-0052CC?style=for-the-badge)

## Presentation du Projet

**SMARTMIFIN** est une solution complete de **Gestion des Operations de Microfinance** developpee par **WEBGRAM**. Le backend expose une API RESTful robuste couvrant l'ensemble du cycle de vie des activites d'un etablissement de microfinance : gestion des clients, produits financiers, octroi de credit, operations de caisse, recouvrement, comptabilite, conformite reglementaire et reporting.

### Objectifs Principaux
*   **Digitalisation :** Automatiser et centraliser l'ensemble des processus operationnels d'une institution de microfinance.
*   **Conformite :** Assurer le respect des normes prudentielles et reglementaires (LBC/FT, ratios prudentiels, BIC).
*   **Performance :** Fournir des outils de pilotage, reporting et analytics pour optimiser la gestion du portefeuille.
*   **Scalabilite :** Architecture pensee pour supporter un reseau multi-agences avec agents terrain.

---

## Architecture Technique

Le projet repose sur une architecture en couches standard Spring Boot :

*   **Langage :** Java (JDK 17+)
*   **Framework :** Spring Boot
*   **Base de Donnees :** PostgreSQL
*   **Securite :** Spring Security & JWT (JSON Web Token)
*   **Build Tool :** Maven
*   **Documentation API :** Swagger UI / OpenAPI

### Structure du Code
```text
src/main/java/sn/webg/smartmifin
├── aspects/          # Gestion transversale (Logs, Audits AOP)
├── configurations/   # Configs Spring (Securite, CORS, Swagger)
├── controllers/      # Points d'entree REST (API)
├── entities/         # Modeles de donnees (JPA/Hibernate)
├── exceptions/       # Gestionnaire global d'exceptions
├── mappers/          # Conversion Entity <-> DTO
├── models/           # Objets de transfert de donnees (DTOs)
├── repositories/     # Acces aux donnees (Spring Data Repository)
└── services/         # Logique metier et regles de gestion
```

---

## Modules Fonctionnels

L'application est organisee en **10 modules metier** couvrant l'integralite des besoins d'un etablissement de microfinance :

### 1. Gestion des Clients (CRM)
*   **Clients :** Enregistrement, fiche client, segmentation de la clientele.
*   **Groupes Solidaires :** Creation de groupes, gestion des membres.
*   **KYC & Conformite :** Profils de risque, documents justificatifs, filtrage des sanctions.
*   **Relation Client :** Reclamations, historique des communications, gestion des consentements.

### 2. Produits Financiers
*   **Produits de Credit :** Catalogue des produits, grille de frais associee.
*   **Produits d'Epargne :** Comptes epargne, Depots a Terme (DAT).
*   **Tontines :** Gestion des produits de tontine.
*   **Parametrage :** Modeles de taux, types de frais, periodicites de remboursement.

### 3. Octroi de Credit
*   **Demandes de Credit :** Saisie et instruction des demandes.
*   **Evaluation Financiere :** Analyse financiere et scoring des clients.
*   **Approbation & Comite :** Comite de credit, decisions, avis de conformite et risque.
*   **Garanties & Suretes :** Enregistrement des garanties, historique des evaluations.

### 4. Operations
*   **Journal des Transactions :** Tracabilite de toutes les operations financieres.
*   **Gestion de Caisse :** Guichets et caisses, mouvements de caisse, cloture de journee.
*   **Virements & Transferts :** Ordres de virement.
*   **Mobile Money :** Gestion du flottant, reconciliation des transactions.

### 5. Suivi & Recouvrement
*   **Portefeuille :** Suivi des credits actifs, echeanciers de remboursement.
*   **Actions de Recouvrement :** Historique des actions, promesses de paiement.
*   **Restructuration :** Reamenagement des credits en difficulte.
*   **Provisionnement :** Calcul et suivi des provisions.
*   **Contentieux :** Dossiers contentieux, realisation des garanties.

### 6. Comptabilite & Finance
*   **Ecritures Comptables :** Plan comptable, schemas d'ecritures automatiques, saisie et lettrage.
*   **Immobilisations :** Fiches d'immobilisations, amortissements.
*   **Budget & Analytique :** Budgets annuels, analyse des ecarts.
*   **Fiscalite :** Declarations fiscales et taxes.
*   **Parametrage :** Plan comptable, journaux comptables, schemas d'ecritures.

### 7. Ressources Humaines
*   **Personnel :** Gestion des employes, postes et fonctions.
*   **Conges & Absences :** Suivi des conges et absences.
*   **Paie :** Bulletins de paie, composantes salariales, avances et prets au personnel.
*   **Performance & Commissions :** Objectifs, primes et commissions.
*   **Formation :** Suivi et catalogue des formations.

### 8. Conformite & Risques
*   **LBC/FT :** Alertes, decisions, declarations de soupcon, clients sanctionnes.
*   **Conformite Prudentielle :** Ratios prudentiels, violations de regles.
*   **Gestion des Risques :** Cartographie des risques, incidents majeurs.
*   **Bureau d'Information Credit (BIC) :** Consentements, alimentation et interrogations BIC.
*   **Politiques & Procedures :** Gestion documentaire reglementaire.

### 9. Agences & Distribution
*   **Reseau d'Agences :** Gestion des agences, points de service, coffres.
*   **Agents Terrain :** Gestion des agents, tournees planifiees, suivi des visites.
*   **Parametres Institution :** Configuration de la structure organisationnelle.

### 10. Reporting & Analytics
*   **Rapports Portefeuille :** Qualite du portefeuille, Portfolio at Risk (PAR), etat des provisions.
*   **Rapports Financiers :** Bilan, compte de resultat, flux de tresorerie.
*   **Rapports Reglementaires :** Ratios prudentiels, declarations periodiques.
*   **Rapports Operationnels :** Transactions, etat des caisses, performance des agences.
*   **Tableaux de Bord :** Vue synthetique pour le pilotage.

---

## Installation et Configuration

### Prerequis
*   Java 17+
*   PostgreSQL installe et fonctionnel
*   Git

### 1. Clonage du projet
```bash
git clone <https://gitlab.com/Agence-WEBGRAM-team/smart-mifin-stage-backend.git>
cd smartmifin-backend
```

### 2. Configuration de la Base de Donnees
Le fichier `src/main/resources/application.yml` utilise des variables d'environnement. Vous devez les definir sur votre systeme ou creer une configuration locale.

**Variables d'environnement requises :**

| Variable | Description | Valeur par defaut (Dev) |
| :--- | :--- | :--- |
| `DB_HOST` | Hote de la base de donnees | `127.0.0.1` |
| `DB_NAME` | Nom de la base | `smartmifin_db` |
| `DB_USERNAME` | Utilisateur PostgreSQL | `postgres` |
| `DB_PASSWORD` | Mot de passe PostgreSQL | `root` (exemple) |

*Assurez-vous de creer la base `smartmifin_db` dans PostgreSQL avant de lancer l'application.*

### 3. Lancement de l'application
Utilisez le wrapper Maven fourni :

```bash
# Compilation et installation des dependances
./mvnw clean install ou mvn clean install ou mvn clean compile

# Demarrage du serveur
./mvnw spring-boot:run
```

L'API sera accessible sur : `http://localhost:7333/smartmifin-api-v1`

---

## Documentation de l'API

Une fois l'application lancee, la documentation interactive Swagger est disponible a l'adresse suivante :

**[http://localhost:7333/smartmifin-api-v1/swagger-ui.html](http://localhost:7333/smartmifin-api-v1/swagger-ui.html)**

---

## Contribution (Workflow Git)

Le projet suit un workflow standard :

1.  Recuperer la derniere version de `dev` : `git checkout dev && git pull`
2.  Creer une branche de fonctionnalite : `git checkout -b feat/nom-fonctionnalite`
3.  Developper et tester.
4.  Pousser la branche : `git push origin feat/nom-fonctionnalite`
5.  Creer une **Merge Request** vers `dev` pour revue de code.

---

## Auteurs et Licence

*   **Proprietaire :** WEBGRAM (Projet SMARTMIFIN).
*   **Realisation Technique :** WEBGRAM.
*   **Annee :** 2026.

> Ce code est confidentiel et destine a l'usage exclusif du projet SMARTMIFIN.
