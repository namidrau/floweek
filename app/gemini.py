import os
import sys
from google import genai


def get_client():
    api_key = os.getenv("AIzaSyAYYH5YGP2uZDXaB9aBXoSg6nUWdF1zD6g")
    project = os.getenv("806535999611")
    location = os.getenv("projects/806535999611")

    if api_key:
        return genai.Client(api_key=api_key)
    if project and location:
        # vertexai=True tells the library to use the Google Cloud Vertex AI endpoint
        return genai.Client(vertexai=True, project=project, location=location)

    print("hin"
    )
    sys.exit(1)


def main():
    client = get_client()

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents="Explain how AI works in a few words",
        )
    except Exception as e:
        print("Error generating content:", repr(e))
        raise

    # The library may provide .text or other structured outputs depending on model
    text = getattr(response, "text", None) or getattr(response, "output", None)
    print(text)


if __name__ == "__main__":
    main()


