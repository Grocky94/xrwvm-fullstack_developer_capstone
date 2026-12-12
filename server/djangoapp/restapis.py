# Uncomment the imports below before you add the function code
import requests
import os
from dotenv import load_dotenv

load_dotenv()

backend_url = os.getenv(
    'backend_url', default="http://localhost:3030")
sentiment_analyzer_url = os.getenv(
    'sentiment_analyzer_url',
    default="http://localhost:5050/")


def get_request(endpoint, **kwargs):
    params = ""
    if (kwargs):
        for key, value in kwargs.items():
            params = params + key + "=" + value + "&"

    request_url = backend_url + endpoint + "?" + params

    print("GET from {} ".format(request_url))
    try:
        # Call get method of requests library with URL and parameters
        response = requests.get(request_url)
        return response.json()
    except Exception:
        # If any error occurs
        print("Network exception occurred")


def post_request(endpoint, json_payload, **kwargs):
    request_url = backend_url + endpoint
    try:
        # This is the line that actually sends the data to Node!
        response = requests.post(request_url, json=json_payload)
        return response.json()
    except Exception as err:
        print(f"Network exception occurred: {err}")
        return None

# def analyze_review_sentiments(text):
# request_url = sentiment_analyzer_url+"analyze/"+text


def analyze_review_sentiments(text):
    request_url = sentiment_analyzer_url + \
        "analyze/" + requests.utils.quote(text, safe="")

    try:
        response = requests.get(request_url, timeout=10)
        response.raise_for_status()
        return response.json()

    except Exception as err:
        print("Sentiment analyzer unavailable:", err)

        # Return a default sentiment instead of crashing Django
        return {"sentiment": "neutral"}


# def post_review(data_dict):

def post_review(data_dict):
    request_url = backend_url + "/insert_review"

    try:
        response = requests.post(
            request_url,
            json=data_dict,
            timeout=10
        )

        print("Node API status:", response.status_code)
        print("Node API response:", response.text)

        response.raise_for_status()
        return response.json()

    except requests.exceptions.RequestException as err:
        print("Review submission failed:", err)
        return None
