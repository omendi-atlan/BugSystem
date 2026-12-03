# Deployment Guide

## Current prototype deployment
The application is static and can be hosted by any static web server. Do not open individual pages via `file://` if browser restrictions interfere with storage or navigation.

### Local
```bash
python -m http.server 8000
```
Then browse to `http://localhost:8000/`.

### Static hosting
1. Publish the contents of the project directory to a static hosting provider.
2. Configure the published directory as the site root.
3. Enforce HTTPS.
4. Verify all page links and static assets.
5. Verify local storage works on the deployed origin.
6. Communicate that data remains in each user's own browser and is not centrally shared.

## Production deployment is a separate project
A production multi-user deployment requires an API, database, authentication, authorisation, migrations, environment configuration, secrets management, backups, monitoring and rollback. None is included in this static prototype.
