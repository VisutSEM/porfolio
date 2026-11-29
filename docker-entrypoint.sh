#!/usr/bin/env sh
set -eu

php artisan config:clear
php artisan migrate --force
php artisan db:seed --class=PortfolioSeeder --force
php artisan config:cache
php artisan route:cache

exec php artisan serve --host=0.0.0.0 --port="${PORT:-8000}"
