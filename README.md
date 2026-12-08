# FreshMart

[Open the live storefront](https://freshmart-eight-sand.vercel.app)

FreshMart pairs a grocery shopping interface with a store owner dashboard. The React and TypeScript front end sends analytics requests to a Python FastAPI service. Recharts renders the dashboard views.

## Two sides of the application

The [customer pages](src/pages/customer) cover the catalog, promotions and store contact. The [owner dashboard](src/pages/dashboard) puts demand predictions, sales forecasts, business insights and recommendations in separate views.

To trace the sales-data workflow, start at the [CSV upload component](src/components/dashboard/CSVUpload.tsx), then inspect the [forecasting screen](src/pages/dashboard/SalesForecastingPage.tsx) and [business insights screen](src/pages/dashboard/BusinessInsightsPage.tsx). The [API client](src/api) connects the browser to the [FastAPI handlers](api/index.py). The standalone model repository documents feature preparation and training from 1,017,209 retail observations.

The dashboard sign-in is a client-side demo gate. Private deployments need server-enforced authorization.
## Run locally
Install a Node version compatible with Vite 8. In the repository root run npm ci and npm run dev. In a second terminal open the api directory, install the packages in requirements.txt and uvicorn, then run python -m uvicorn index:app --port 8000. For contact form delivery configure your own EmailJS service ID, template ID and public key.

[Standalone model implementation and training overview](https://github.com/FakeNoTn/retail-forecast-api)

