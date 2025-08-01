@startuml
!theme plain
skinparam linetype ortho
skinparam ranksep 60
skinparam nodesep 50

' Style des entités
skinparam entity {
  BackgroundColor #F0F0F0
  BorderColor black
  FontSize 10
}

' Entité Role
entity "Role" as role {
  * id_role : INTEGER <<PK, NOT NULL>>
  --
  name_role : TEXT <<NOT NULL>>
}

' Entité Users  
entity "User" as users {
  * id_user : INTEGER <<PK, NOT NULL>>
  --
  pseudo : TEXT <<NOT NULL>>
  mail : TEXT <<NOT NULL, UNIQUE>>
  mot_de_passe : TEXT <<NOT NULL>>
  Avatar : VARCHAR(50)
  biography : TEXT
  profil_public : BOOLEAN
  + id_role : INTEGER <<FK, NOT NULL>>
}

' Entité Games
entity "Game" as games {
  * id_games : INTEGER <<PK, NOT NULL>>
  --
  name : TEXT <<NOT NULL>>
  description : TEXT <<NOT NULL>>
  release_date : TIMESTAMPTZ <<NOT NULL>>
}

' Entité Status
entity "Status" as status {
  * id_status : INTEGER <<PK, NOT NULL>>
  --
  name : TEXT <<NOT NULL>>
  color : VARCHAR(50) <<NOT NULL>>
}

' Entité categories
entity "Category" as categories {
  * id_categories : INTEGER <<PK, NOT NULL>>
  --
  name : TEXT <<NOT NULL>>
  description : TEXT
}

' Entité plateform
entity "Platform" as platform {
  * id_platform : INTEGER <<PK, NOT NULL>>
  --
  name : TEXT <<NOT NULL>>
}

' Entité Challenge
entity "Challenge" as challenge {
  * id_challenge : INTEGER <<PK, NOT NULL>>
  --
  name : TEXT <<NOT NULL>>
  description : TEXT <<NOT NULL>>
  rules_games : TEXT <<NOT NULL>>
  name_autor : TEXT <<NOT NULL>>
  date_create : TIMESTAMPTZ <<NOT NULL>>
  date_open : TIMESTAMPTZ <<NOT NULL>>
  date_finish : TIMESTAMPTZ <<NOT NULL>>
  + id_status : INTEGER <<FK, NOT NULL>>
  + id_games : INTEGER <<FK, NOT NULL>>
}

' Entité Participation
entity "Participation" as participation {
  * id_participation : INTEGER <<PK, NOT NULL>>
  --
  date_inscription : DATE <<NOT NULL>>
  temps_realise : TIME <<NOT NULL>>
  video : VARCHAR(255) <<NOT NULL>>
  score : INTEGER <<NOT NULL>>
  + id_challenge : INTEGER <<FK, NOT NULL>>
  + id_user : INTEGER <<FK, NOT NULL>>
}

' Tables de liaison avec style entité
entity "Creer" as creer {
  * id_user : INTEGER <<FK, NOT NULL>>
  * id_challenge : INTEGER <<FK, NOT NULL>>
}

entity "Contient" as contient {
  * id_games : INTEGER <<FK, NOT NULL>>
  * id_categories : INTEGER <<FK, NOT NULL>>
}

entity "Supporte" as supporte {
  * id_games : INTEGER <<FK, NOT NULL>>
  * id_platform : INTEGER <<FK, NOT NULL>>
}

entity "Soumettre" as soumettre {
  * id_user : INTEGER <<FK, NOT NULL>>
  * id_participation : INTEGER <<FK, NOT NULL>>
}

entity "Prouvent" as prouvent {
  * id_challenge : INTEGER <<FK, NOT NULL>>
  * id_participation : INTEGER <<FK, NOT NULL>>
}

' Relations avec labels
role ||--o{ users : "has users"
users ||--o{ creer : "creates"
users ||--o{ soumettre : "submits"

games ||--o{ challenge : "concerns"
games ||--o{ contient : "contains"
games ||--o{ supporte : "supports"

status ||--o{ challenge : "has"

categories ||--o{ contient : ""
platform ||--o{ supporte : ""

challenge ||--o{ creer : ""
challenge ||--o{ prouvent : "comes from"

participation ||--o{ soumettre : ""
participation ||--o{ prouvent : ""

@enduml