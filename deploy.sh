#!/usr/bin/env bash

# abort on errors
set -e

# ===================================================
#     GitHub Pages Deployment Script (Vite/React)
# ===================================================

echo "Fetching remote origin URL..."
REPO_URL=$(git config --get remote.origin.url || true)

if [ -z "$REPO_URL" ]; then
  echo "ERROR: Could not find remote 'origin' URL."
  echo "Please make sure you have a git remote added (e.g., git remote add origin <url>)."
  exit 1
fi

echo "Found remote: $REPO_URL"

# Extract repo name from URL
# Example URLs:
# git@github.com:username/repo-name.git
# https://github.com/username/repo-name.git

REPO_NAME_WITH_GIT="${REPO_URL##*/}"
REPO_NAME="${REPO_NAME_WITH_GIT%.git}"

echo "Repository name: $REPO_NAME"
echo ""

# build with dynamic base
echo "Building the project..."
npm run build -- --base="/$REPO_NAME/"

# navigate into the build output directory
echo "Navigating to 'dist' directory..."
cd dist

# if you are deploying to a custom domain
# echo 'www.example.com' > CNAME

echo "Initializing temporary git repository in dist..."
git init
git checkout -b main
git add -A
git commit -m "Automated deployment to gh-pages"

echo ""
echo "Pushing to gh-pages branch on remote..."
# if you are deploying to https://<USERNAME>.github.io/<REPO>
git push -f "$REPO_URL" main:gh-pages

# navigate back
cd -

echo ""
echo "==================================================="
echo "Deployment to gh-pages completed successfully!"
echo "==================================================="
