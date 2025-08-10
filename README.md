# Amazon Deals Backend (Render-ready)

This is a simple Node.js Express backend that fetches Amazon.ca product data using SerpApi.

## Requirements
- Node.js 18+
- SerpApi account (free or paid)
- Render account for deployment

## Setup (Local)
1. Clone repo
2. Run `npm install`
3. Copy `.env.example` to `.env` and fill in your SerpApi key
4. Run `npm start`
5. API runs on `http://localhost:3000/api/deals?q=searchterm`

## Deploy to Render
1. Push repo to GitHub
2. On Render, create a new Web Service from GitHub repo
3. Environment:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add `SERP_API_KEY` env var in Render dashboard
4. Deploy and get your backend URL

## Example API call
```
GET /api/deals?q=headphones
```
