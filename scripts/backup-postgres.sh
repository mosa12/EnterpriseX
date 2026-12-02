#!/usr/bin/env sh
set -eu
: "${DATABASE_URL:?Set DATABASE_URL}"
pg_dump "$DATABASE_URL" --format=custom --file="${1:-enterprisex-backup.dump}"
echo "Backup written. Validate restore in an isolated database before relying on it."
