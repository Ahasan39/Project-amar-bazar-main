#!/usr/bin/env sh
# Promote Hostinger static build files from public_html/client/ to public_html/ root
# and remove unused public_html/server/ and public_html/client/ directories.
#
# Usage (Hostinger SSH or post-deploy hook):
#   sh scripts/promote-public-html.sh                  # defaults to ./public_html or $HOME/public_html
#   sh scripts/promote-public-html.sh /path/to/public_html

set -eu

if [ "${1:-}" != "" ]; then
  PUBLIC_HTML="$1"
elif [ -d "./public_html" ]; then
  PUBLIC_HTML="./public_html"
elif [ -d "${HOME:-}/public_html" ]; then
  PUBLIC_HTML="${HOME}/public_html"
else
  echo "Error: public_html directory not found. Pass it explicitly: sh scripts/promote-public-html.sh /path/to/public_html" >&2
  exit 1
fi

CLIENT_DIR="${PUBLIC_HTML}/client"
SERVER_DIR="${PUBLIC_HTML}/server"

if [ ! -d "${CLIENT_DIR}" ]; then
  if [ -f "${PUBLIC_HTML}/index.html" ] || [ -f "${PUBLIC_HTML}/_shell.html" ]; then
    echo "Info: ${CLIENT_DIR} does not exist; ${PUBLIC_HTML} already has root HTML files."
    if [ -d "${SERVER_DIR}" ]; then
      rm -rf "${SERVER_DIR}"
      echo "Removed unused ${SERVER_DIR}."
    fi
    exit 0
  fi
  echo "Error: neither ${CLIENT_DIR} nor ${PUBLIC_HTML}/index.html exists." >&2
  exit 1
fi

if [ ! -f "${CLIENT_DIR}/index.html" ] && [ ! -f "${CLIENT_DIR}/_shell.html" ]; then
  echo "Error: ${CLIENT_DIR} is missing index.html and _shell.html; aborting before modifying ${PUBLIC_HTML}." >&2
  exit 1
fi

echo "Promoting ${CLIENT_DIR} contents into ${PUBLIC_HTML}..."

# Copy all regular files, folders, and dotfiles (including .htaccess) without
# deleting Hostinger-managed directories such as .well-known/ or cgi-bin/.
cp -a "${CLIENT_DIR}/." "${PUBLIC_HTML}/"

# Guarantee index.html and 404.html exist if only _shell.html was emitted
if [ ! -f "${PUBLIC_HTML}/index.html" ] && [ -f "${PUBLIC_HTML}/_shell.html" ]; then
  cp "${PUBLIC_HTML}/_shell.html" "${PUBLIC_HTML}/index.html"
fi
if [ ! -f "${PUBLIC_HTML}/404.html" ] && [ -f "${PUBLIC_HTML}/_shell.html" ]; then
  cp "${PUBLIC_HTML}/_shell.html" "${PUBLIC_HTML}/404.html"
fi

# Clean up nested build folders (server/ is unused on static shared hosting)
rm -rf "${CLIENT_DIR}" "${SERVER_DIR}"

# Verify required root artifacts
for required in index.html _shell.html 404.html .htaccess; do
  if [ ! -f "${PUBLIC_HTML}/${required}" ]; then
    echo "Error: expected ${PUBLIC_HTML}/${required} after promotion, but it is missing." >&2
    exit 1
  fi
done

echo "Done: ${PUBLIC_HTML} root is ready (client/ promoted, server/ removed)."
