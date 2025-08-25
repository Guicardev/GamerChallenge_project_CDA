# PLAN DE TEST POUR LA PARTIE CHALLENGE V1 - CONTROLLERS ET ROUTERS - INSOMNIA

| **Rôle**                 | **Statut actuel du challenge** | **Action**           | **Résultat attendu**                                                    | **Code HTTP** |
| ------------------------ | ------------------------------ | -------------------- | ----------------------------------------------------------------------- | ------------- |
| Créateur                 | Actif                          | Demande suppression  | `status = Demande de suppression`, message de confirmation              | 202           |
| Créateur                 | Demande de suppression         | Nouvelle demande     | Message : déjà une demande en attente                                   | 409           |
| Créateur                 | Supprimé                       | Nouvelle demande     | Message : challenge déjà supprimé                                       | 409           |
| Créateur                 | Demande rejetée                | Nouvelle demande     | `status = Demande de suppression`, message de confirmation              | 202           |
| Modérateur/Admin         | Demande de suppression         | Accepter suppression | `status = Supprimé`, `date_finish` mise à jour, message de confirmation | 200           |
| Modérateur/Admin         | Supprimé                       | Nouvelle suppression | Message : challenge déjà supprimé                                       | 409           |
| Modérateur/Admin         | Demande rejetée ou autre       | Supprimer            | `status = Supprimé`, `date_finish` mise à jour, message de confirmation | 200           |
| Utilisateur non-créateur | N'importe quel statut          | Supprimer            | Message : pas le droit de supprimer                                     | 403           |
| Tout utilisateur         | Challenge inexistant           | Supprimer            | Passage au middleware 404                                               | 404           |

## 1. Créateur du challenge

### Cas 1 : Challenge actif, pas de demande de suppression

Action : Le créateur envoie une demande de suppression.

Attendu : status = Demande de suppression, 202 Accepted, message de confirmation.

---

### Cas 2 : Challenge déjà en demande de suppression

Action : Le créateur envoie une nouvelle demande.

Attendu : 409 Conflict, message indiquant que la demande est déjà en attente.

---

### Cas 3 : Challenge déjà supprimé

Action : Le créateur tente de demander une suppression.

Attendu : 409 Conflict, message indiquant que le challenge est déjà supprimé.

---

### Cas 4 : Challenge avec demande rejetée

Action : Le créateur fait une nouvelle demande de suppression.

Attendu : status = Demande de suppression, 202 Accepted.

---

## 2. Modérateur / Admin

### Cas 1 : Challenge avec demande en attente

Action : Modérateur accepte la suppression.

Attendu : status = Supprimé, date_finish mise à jour, 200 OK, message de confirmation.

---

### Cas 2 : Challenge déjà supprimé

Action : Modérateur tente de supprimer à nouveau.

Attendu : 409 Conflict, message indiquant que le challenge est déjà supprimé.

---

### Cas 3 : Challenge avec demande rejetée ou autre statut

Action : Modérateur supprime le challenge.

Attendu : status = Supprimé, date_finish mise à jour, 200 OK.

---

## 3. Utilisateur non-créateur / non-modérateur

Action : Tente de supprimer un challenge.

Attendu : 403 Forbidden, message indiquant qu’il n’a pas les droits.

## 4. Challenge inexistant

Action : Tente de supprimer un challenge avec un id invalide.

Attendu : 404 Not Found (passage au middleware 404).

## 5. Vérification de la BDD

Après chaque action :

Vérifier que id_status est bien mis à jour.

Vérifier que date_finish est définie seulement quand le challenge est supprimé.

Vérifier qu’aucune suppression réelle (destroy) n’a été faite si tu utilises le “soft delete” via status.
