#!/usr/bin/env sh
set -eu

PORT="${PORT:-10000}"
sed -ri "s/^Listen [0-9]+/Listen ${PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

php artisan config:clear
php artisan migrate --force
php artisan db:seed --class=PortfolioSeeder --force
php artisan config:cache
php artisan route:cache

chown -R www-data:www-data /app/storage /app/bootstrap/cache

exec apache2-foreground
