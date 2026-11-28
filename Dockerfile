FROM php:8.3-cli-alpine

RUN docker-php-ext-install pdo_mysql
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app
COPY frontend/ /app/frontend/
COPY backend/ /app/backend/
COPY router.php /app/router.php

WORKDIR /app/backend
RUN composer install --no-dev --prefer-dist --no-interaction --optimize-autoloader

WORKDIR /app
ENV PORT=8080
EXPOSE 8080
CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-8080} -t /app/frontend /app/router.php"]
