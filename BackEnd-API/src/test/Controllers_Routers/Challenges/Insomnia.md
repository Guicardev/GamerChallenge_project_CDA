# INSOMNIA TEST VERIFICATION

## INFORMATIONS

## Créateur / Utilisateur connecté :

Challenge actif → demande de suppression

Challenge avec demande en attente → conflit 409

Challenge déjà supprimé → conflit 409

Challenge avec demande rejetée → nouvelle demande possible

## Admin/Modérateur :

Challenge avec demande en attente → accepte la suppression

Challenge déjà supprimé → conflit 409

Challenge actif ou autre statut → suppression directe

## Utilisateur non connecté / non-créateur :

Tentative → 403 Forbidden

# JSON

```json
{
  "_type": "export",
  "__export_format": 4,
  "__export_date": "2025-08-21T12:30:00.000Z",
  "__export_source": "insomnia.desktop.app:v2025.2.0",
  "resources": [
    {
      "_id": "req_delete_creator_active",
      "_type": "request",
      "name": "DELETE Challenge - Creator (Actif)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/1",
      "headers": [
        { "name": "Authorization", "value": "Bearer <token_creator>" }
      ]
    },
    {
      "_id": "req_delete_creator_pending",
      "_type": "request",
      "name": "DELETE Challenge - Creator (Demande en attente)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/2",
      "headers": [
        { "name": "Authorization", "value": "Bearer <token_creator>" }
      ]
    },
    {
      "_id": "req_delete_creator_deleted",
      "_type": "request",
      "name": "DELETE Challenge - Creator (Déjà supprimé)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/3",
      "headers": [
        { "name": "Authorization", "value": "Bearer <token_creator>" }
      ]
    },
    {
      "_id": "req_delete_creator_rejected",
      "_type": "request",
      "name": "DELETE Challenge - Creator (Demande rejetée)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/4",
      "headers": [
        { "name": "Authorization", "value": "Bearer <token_creator>" }
      ]
    },
    {
      "_id": "req_delete_admin_pending",
      "_type": "request",
      "name": "DELETE Challenge - Admin/Modérateur (Demande en attente)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/5",
      "headers": [{ "name": "Authorization", "value": "Bearer <token_admin>" }]
    },
    {
      "_id": "req_delete_admin_deleted",
      "_type": "request",
      "name": "DELETE Challenge - Admin/Modérateur (Déjà supprimé)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/6",
      "headers": [{ "name": "Authorization", "value": "Bearer <token_admin>" }]
    },
    {
      "_id": "req_delete_admin_active",
      "_type": "request",
      "name": "DELETE Challenge - Admin/Modérateur (Actif/Autre statut)",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/7",
      "headers": [{ "name": "Authorization", "value": "Bearer <token_admin>" }]
    },
    {
      "_id": "req_delete_user_forbidden",
      "_type": "request",
      "name": "DELETE Challenge - User non-créateur",
      "method": "DELETE",
      "url": "http://localhost:3000/challenge/8",
      "headers": [
        { "name": "Authorization", "value": "Bearer <token_other_user>" }
      ]
    }
  ]
}
```

## INSTRUCTIONS

Importer dans Insomnia : Fichier → Importer → Depuis JSON

Remplacer les <token\_…> par tes JWT de test > une fois qu'on les auras, supprimé l'en-tête "Autorization"

Adapter les id de challenge selon ce qui est présent dans ta BDD

Exécuter chaque requête pour vérifier les codes et messages retournés
