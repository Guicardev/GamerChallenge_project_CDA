@startuml
!theme plain
skinparam linetype ortho
skinparam ranksep 80
skinparam nodesep 70

' Style amélioré des entités
skinparam entity {
BackgroundColor #F8F9FA
BorderColor #495057
FontSize 11
FontStyle bold
}

' Style des relations
skinparam arrow {
Color #6C757D
FontSize 9
}

' Entité Role (haut-gauche)
entity "Role" as role {
- **id_role** : INTEGER <<PK, NOT NULL>>
  ==
  name_role : TEXT <<NOT NULL>>
}

' Entité Categories (haut-centre)
entity "Category" as categories {
- **id_categories** : INTEGER <<PK, NOT NULL>>
  ==
  name : TEXT <<NOT NULL>>
  description : TEXT
}

' Entité Platform (haut-droite)
entity "Platform" as platform {
- **id_platform** : INTEGER <<PK, NOT NULL>>
  ==
  name : TEXT <<NOT NULL>>
}

' Entité Users (milieu-gauche)
entity "User" as users {
- **id_user** : INTEGER <<PK, NOT NULL>>
  ==
  pseudo : TEXT <<NOT NULL>>
  mail : TEXT <<NOT NULL, UNIQUE>>
  mot_de_passe : TEXT <<NOT NULL>>
  Avatar : VARCHAR(50)
  biography : TEXT
  profil_public : BOOLEAN
  --
  * id_role : INTEGER <<FK, NOT NULL>>
}

' Table de liaison Contient (milieu)
entity "Contient" as contient {
- **id_games** : INTEGER <<FK, NOT NULL>>
- **id_categories** : INTEGER <<FK, NOT NULL>>
}

' Entité Games (milieu-centre)
entity "Game" as games {
- **id_games** : INTEGER <<PK, NOT NULL>>
  ==
  name : TEXT <<NOT NULL>>
  description : TEXT <<NOT NULL>>
  release_date : TIMESTAMPTZ <<NOT NULL>>
}

' Table de liaison Supporte (milieu-droite)
entity "Supporte" as supporte {
- **id_games** : INTEGER <<FK, NOT NULL>>
- **id_platform** : INTEGER <<FK, NOT NULL>>
}

' Table de liaison Liker (milieu-bas-gauche)
entity "Liker" as liker {
- **id_user** : INTEGER <<FK, NOT NULL>>
- **id_challenge** : INTEGER <<FK, NOT NULL>>
}

' Entité Challenge (centre)
entity "Challenge" as challenge {
- **id_challenge** : INTEGER <<PK, NOT NULL>>
  ==
  name : TEXT <<NOT NULL>>
  description : TEXT <<NOT NULL>>
  rules_games : TEXT <<NOT NULL>>
  name_autor : TEXT <<NOT NULL>>
  date_create : TIMESTAMPTZ <<NOT NULL>>
  date_open : TIMESTAMPTZ <<NOT NULL>>
  date_finish : TIMESTAMPTZ <<NOT NULL>>
  --
  * id_status : INTEGER <<FK, NOT NULL>>
  * id_games : INTEGER <<FK, NOT NULL>>
}

' Entité Status (droite)
entity "Status" as status {
- **id_status** : INTEGER <<PK, NOT NULL>>
  ==
  name : TEXT <<NOT NULL>>
  color : VARCHAR(50) <<NOT NULL>>
}

' Table de liaison Vote (bas-gauche)
entity "Vote" as vote {
- **id_user** : INTEGER <<FK, NOT NULL>>
- **id_participation** : INTEGER <<FK, NOT NULL>>
}

' Entité Participation (bas-centre)
entity "Participation" as participation {
- **id_participation** : INTEGER <<PK, NOT NULL>>
  ==
  date_inscription : DATE <<NOT NULL>>
  temps_realise : TIME <<NOT NULL>>
  video : VARCHAR(255) <<NOT NULL>>
  score : INTEGER <<NOT NULL>>
  --
  * id_challenge : INTEGER <<FK, NOT NULL>>
  * id_user : INTEGER <<FK, NOT NULL>>
}



' Relations principales avec labels clairs
role ||--o{ users : "has users"
users ||--o{ vote : "votes"
users ||--o{ liker : "likes"

games ||--o{ challenge : "concerns"
games ||--o{ contient : "contains"
games ||--o{ supporte : "supports"

status ||--o{ challenge : "has status"

categories ||--o{ contient : ""
platform ||--o{ supporte : ""

challenge ||--o{ liker : ""

participation ||--o{ vote : ""

@enduml