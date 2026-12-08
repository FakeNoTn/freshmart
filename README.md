# FreshMart

[Open the live storefront](https://freshmart-eight-sand.vercel.app)

FreshMart pairs a grocery shopping interface with a store owner dashboard. The React and TypeScript front end sends analytics requests to a Python FastAPI service. Recharts renders the dashboard views.

## Explore the source
- src/pages/customer contains the shopping interface; src/pages/dashboard contains the business views.
- src/api handles the browser-to-service connection.
- api/index.py defines demand, forecasting and recommendation endpoints. The model classes and serialized NumPy parameters are in api/.
- The dashboard sign-in is a client-side demo gate. It should not be used to protect private business records.

## Run locally
Install a Node version compatible with Vite 8. In the repository root run npm ci and npm run dev. In a second terminal open the api directory, install the packages in requirements.txt and uvicorn, then run python -m uvicorn index:app --port 8000. For contact form delivery configure your own EmailJS service ID, template ID and public key.

[Standalone model implementation and training overview](https://github.com/FakeNoTn/retail-forecast-api)
