# Full-Stack Car Dealership Review Platform

**Live Demo:** [https://dealership.2ia2els76tip.us-south.codeengine.appdomain.cloud/](https://dealership.2ia2els76tip.us-south.codeengine.appdomain.cloud/)

A full-stack web application that lets users browse car dealerships across the US, filter by state, read customer reviews with automated sentiment analysis, and submit new reviews.

<img width="1910" height="447" alt="admin_user_logout" src="https://github.com/user-attachments/assets/cce7d0a0-73d8-4d1a-a1c6-0550bec0e088" />
<img width="1916" height="545" alt="admin_user_django" src="https://github.com/user-attachments/assets/cab50c6a-7b9f-41b2-9eaf-5120ece769b5" />
<img width="1906" height="968" alt="deployed_add_review" src="https://github.com/user-attachments/assets/4928b925-b6d4-47e3-903d-7528eaeeab4e" />
<img width="1907" height="953" alt="deployed_dealer_detail" src="https://github.com/user-attachments/assets/196e38bb-1803-42dc-9dfe-a150b2526e30" />
<img width="1912" height="960" alt="deployed_loggedin" src="https://github.com/user-attachments/assets/356feaf0-41ec-47d9-a292-1d39d83c8aad" />
<img width="1905" height="962" alt="deployed_landingpage" src="https://github.com/user-attachments/assets/111e3bae-5b14-4d7f-a8b9-17dfeb104350" />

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
