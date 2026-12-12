# Full-Stack Car Dealership Review Platform

**Live Demo:** [https://dealership.2ia2els76tip.us-south.codeengine.appdomain.cloud/](https://dealership.2ia2els76tip.us-south.codeengine.appdomain.cloud/)

A full-stack web application that lets users browse car dealerships across the US, filter by state, read customer reviews with automated sentiment analysis, and submit new reviews.

---

## Screenshots

### Dealership Homepage
![Dealership Homepage](screenshots/homepage.png)

### Dealer Reviews with Sentiment Analysis
![Dealer Reviews](screenshots/dealer-reviews.png)

### Post a New Review
![Post Review Form](screenshots/post-review.png)

### CI/CD Pipeline (GitHub Actions)
![GitHub Actions Passing Run](screenshots/github-actions.png)

---

## Tech Stack & Architecture

| Layer | Technology | Role |
|---|---|---|
| **Frontend** | React, HTML, CSS, Bootstrap | Dynamic UI for browsing dealers, filtering by state, and posting reviews |
| **Backend** | Django (Python), Gunicorn, SQLite | User authentication, car make/model management, and API proxy |
| **Dealer & Review API** | Node.js, Express, MongoDB | Microservice storing and serving dealership and customer review data |
| **Sentiment Analysis** | Python NLP Microservice | Evaluates review text as positive, neutral, or negative |
| **Containerization** | Docker (`Dockerfile`, `entrypoint.sh`, `.dockerignore`) | Packages the Django + React build for consistent cloud deployment |
| **Cloud Deployment** | IBM Cloud Code Engine & IBM Container Registry | Hosts the containerized full-stack application on a public HTTPS endpoint |
| **CI/CD** | GitHub Actions (`flake8`) | Runs automated Python linting on every push to `main` |

---

## What I Built & Fixed

* **Containerized & Deployed Production App:** Built a custom `Dockerfile` and `entrypoint.sh` using Gunicorn to run database migrations, collect static files, and serve the Django + React bundle on IBM Cloud Code Engine.
* **Resolved Production Security & Routing Issues:** Configured Django `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS` for the cloud domain, and fixed a frontend URL-parsing bug in `Dealer.jsx` (`window.location.origin`) that broke `/postreview/:id` navigation when the domain contained the word `dealer`.
* **Fixed CI/CD Linting Pipeline:** Resolved `flake8` failures across the Django codebase by cleaning unused imports/variables (`autoflake`, `autopep8`), removing duplicate view/import definitions in `views.py`, and configuring `.flake8` so GitHub Actions passes cleanly on every push.
* **Integrated Multi-Service Backend:** Connected Django views to the Express/MongoDB dealer/review API and the Sentiment Analyzer microservice, verifying endpoints with cURL.
