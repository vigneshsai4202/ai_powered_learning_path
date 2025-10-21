import requests

# Test registration
response = requests.post(
    "http://localhost:8000/auth/register",
    json={"email": "test@test.com", "name": "Test User", "password": "test123"}
)
print("Registration:", response.status_code, response.text)
