FROM nginx:stable-alpine

# Variables d'env
ENV NGINXUSER=www \
    NGINXGROUP=www

# Créer l'utilisateur non root (bonne pratique sécurité)
RUN addgroup -S ${NGINXGROUP} && adduser -S ${NGINXUSER} -G ${NGINXGROUP}

# Créer le répertoire de l'app
RUN mkdir -p /var/www/html/public \
    && chown -R ${NGINXUSER}:${NGINXGROUP} /var/www/html

# Copier la configuration nginx
COPY default.conf /etc/nginx/conf.d/default.conf

# Copier les fichiers de ton SPA
# COPY ./web-content /var/www/html/public pour le dist ceci
COPY ../../FrontEnd-SPA/dist /var/www/html/public

# Exposer les ports HTTP/HTTPS
EXPOSE 80 443

# Forcer nginx à utiliser l’utilisateur non root
# Modifier le USER de NGINX
# sed (stream editor) est un outil de modification de texte
# ! il y a deux espaces entre user et nginx/user
RUN sed -i "s/user  nginx;/user ${NGINXUSER};/g" /etc/nginx/nginx.conf

# Lancer nginx (défini par défaut mais on garde pour clarté)
CMD ["nginx", "-g", "daemon off;"]
