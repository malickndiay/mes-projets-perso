package sn.webg.smartmifin.tools;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import lombok.experimental.FieldDefaults;

@FieldDefaults(level = AccessLevel.PRIVATE)
public class ActionType {
    // Agents douaniers
    public static final String READ_AGENT = "Consultation d'agent : Administration / Agents / Bouton Consulter";
    public static final String UPDATE_AGENT = "Modification d'agent : Administration / Agents / Bouton Modifier";
    public static final String CREATE_AGENT = "Ajout d'agent : Administration / Agents / Bouton Nouvel agent";
    public static final String DELETE_AGENT = "Suppression d'agent : Administration / Agents / Bouton Supprimer";
    public static final String ADD_PROFILPHOTO_AGENT = "Ajout photo de profil agent : Administration / Agents / Bouton photo profil / Ajouter";
    public static final String UPDATE_PROFILPHOTO_AGENT = "Modification photo de profil agent : Administration / Agents / Bouton photo profil / Modifier";
    public static final String READ_PROFILPHOTO_AGENT = "Consultation photo de profil agent : Administration / Agents / Bouton photo profil";
    public static final String DELETE_PROFILPHOTO_AGENT = "Suppression photo de profil agent : Administration / Agents / Bouton photo profil / Supprimer la photo";
    public static final String DOWNLOAD_PROFILPHOTO_AGENT = "Téléchargement photo de profil agent : Administration / Agents / Bouton photo profil";

    // Documents
    public static final String READ_DOCUMENT = "Consultation des documents : GESTION PROJET / Liste projets / Avancement Detailles / Onglet Document";
    public static final String ADD_DOCUMENT = "Ajout des documents : GESTION PROJET / Liste projets / Avancement Detailles / Onglet Document / Nouveau document";
    public static final String UPDATE_DOCUMENT = "Modification des documents : GESTION PROJET / Liste projets / Avancement Detailles / Onglet Document / Modifier";
    public static final String DELETE_DOCUMENT = "Suppression des documents : GESTION PROJET / Liste projets / Avancement Detailles / Onglet Document / Supprimer";
    public static final String READ_FILE_DOCUMENT = "Lecture fichier document : GESTION PROJET / Liste projets / Avancement Detailles / Onglet Document / Lire";

    // Profils
    public static final String READ_PROFILE = "Consultation des profils : SECURITE / Profils";
    public static final String ADD_PROFILE = "Ajout de profil : SECURITE / Profils / Ajouter Nouveau profil";
    public static final String UPDATE_PROFILE = "Modification de profil : SECURITE / Profils / Modifier";
    public static final String DELETE_PROFILE = "Suppression de profil : SECURITE / Profils / Supprimer";
    public static final String CONFIGURE_PROFILE = "Configuration de profil : SECURITE / Profils / Configurer";

    // Utilisateurs
    public static final String READ_USER = "Consultation des utilisateurs : SECURITE / Utilisateurs";
    public static final String ADD_USER = "Ajout d'utilisateur : SECURITE / Utilisateurs / Ajouter Nouvel utilisateur";
    public static final String UPDATE_USER = "Modification d'utilisateur : SECURITE / Utilisateurs / Modifier";
    public static final String DELETE_USER = "Suppression d'utilisateur : SECURITE / Utilisateurs / Supprimer";
    public static final String CONNEXION = "Connexion : Page connexion";

    // Référentiels
    public static final String READ_LABEL = "Consultation référentiels simples : Référentiels / Simples";
    public static final String ADD_LABEL = "Ajout référentiel simple : Référentiels / Simples / Nouveau";
    public static final String UPDATE_LABEL = "Modification référentiel simple : Référentiels / Simples / Modifier";
    public static final String DELETE_LABEL = "Suppression référentiel simple : Référentiels / Simples / Supprimer";

    // Journal
    public static final String READ_LOG = "Consultation journal : Sécurité / Journaux";

    // Alertes
    public static final String READ_ALERTE = "Consultation alertes : Alertes / Liste";
    public static final String ADD_ALERTE = "Ajout alerte : Alertes / Liste / Nouvelle";
    public static final String UPDATE_ALERTE = "Modification alerte : Alertes / Liste / Modifier";
    public static final String DELETE_ALERTE = "Suppression alerte : Alertes / Liste / Supprimer";
    public static final String READ_TEMPLATE = "Consultation templates alertes : Alertes / Templates";
    public static final String ADD_TEMPLATE = "Ajout template alerte : Alertes / Templates / Nouveau";
    public static final String UPDATE_TEMPLATE = "Modification template alerte : Alertes / Templates / Modifier";
    public static final String DELETE_TEMPLATE = "Suppression template alerte : Alertes / Templates / Supprimer";

    // Structures
    public static final String READ_STRUCTURE = "Consultation structures : Référentiels / Structures";
    public static final String ADD_STRUCTURE = "Ajout structure : Référentiels / Structures / Nouvelle";
    public static final String UPDATE_STRUCTURE = "Modification structure : Référentiels / Structures / Modifier";
    public static final String DELETE_STRUCTURE = "Suppression structure : Référentiels / Structures / Supprimer";


    // Messagerie
    public static final String READ_MESSAGE = "Consultation Message : Relations Usagers / Messagerie";
    public static final String CREATE_MESSAGE = "Réception Message : Relations Usagers / Messagerie / Nouveau";
    public static final String REPLY_MESSAGE = "Réponse Message : Relations Usagers / Messagerie / Répondre";
    public static final String DELETE_MESSAGE = "Suppression Message : Relations Usagers / Messagerie / Supprimer";
    public static final String ARCHIVE_MESSAGE = "Archivage Message : Relations Usagers / Messagerie / Archiver";

    // Chat
    public static final String READ_CHAT_SESSION = "Consultation Chat : Relations Usagers / Chat";
    public static final String SEND_CHAT_MESSAGE = "Envoi message Chat : Relations Usagers / Chat / Répondre";
    public static final String CLOSE_CHAT_SESSION = "Clôture session Chat : Relations Usagers / Chat / Clôturer";
    public static final String DELETE_CHAT_SESSION = "Suppression session Chat : Relations Usagers / Chat / Supprimer";

    // Toutes permissions
    public static final String ALL_ACCESS = "Toutes les permissions : Administration / Toutes les actions";
}
