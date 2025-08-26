FROM nginx:stable-alpine

# ? vars d'env
ENV NGINXUSER=www
ENV NGINXGROUP=www

# culture générale
RUN adduser -g ${NGINXGROUP} -s /bin/sh -D ${NGINXUSER}

# Créer le répertoire de notre appli
RUN mkdir -p /var/www/html/public

# conf.d pour conf directory
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf


# on copie Le HTML dans le conteneur
COPY ./web-content /var/www/html/public

# Envoie des autres fichiers
COPY ./web-content/assets /var/www/html/public/assets

EXPOSE 80

# Modifier le USER de NGINX
# sed (stream editor) est un outil de modification de texte
# ! il y a deux espaces entre user et nginx/user
RUN sed -i "s/user  nginx/user  ${NGINXUSER}/g" /etc/nginx/nginx.conf
