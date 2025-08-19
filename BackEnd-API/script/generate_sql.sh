#!/bin/sh

# Vérifier que les variables sont définies
if [ -z "$DB_USER" ] || [ -z "$DB_PASSWORD" ] || [ -z "$DB_NAME" ]; then # Verification que les variable existent( || <-- OU logique)
  echo "Erreur : Les variables DB_USER, DB_PASSWORD ou DB_NAME ne sont pas définies."
  exit 1
fi

# Traiter uniquement le fichier 01-init.sql.template
# Determine le fichier d'entree ainsi que le fichier de sortie de l'operation
INPUT_FILE="/docker-entrypoint-initdb.d/01-init.sql.template"
OUTPUT_FILE="/docker-entrypoint-initdb.d/01-init.sql"

# SI le dichier d'entree existe alors on continue .
if [ -f "$INPUT_FILE" ]; then
  echo "Génération de $OUTPUT_FILE à partir de $INPUT_FILE..."
  sed \ 
  # remplacement des variable placeholder en variable d'environnement 
    -e "s/__DB_USER__/$DB_USER/g" \
    -e "s/__DB_PASSWORD__/$DB_PASSWORD/g" \
    -e "s/__DB_NAME__/$DB_NAME/g" \
    "$INPUT_FILE" > "$OUTPUT_FILE" # generation du fichier de sortie et suppression du fichier d'entree
  echo "$OUTPUT_FILE généré avec succès."
else
  echo "Erreur : Le fichier $INPUT_FILE n'existe pas." 
  exit 1
fi
