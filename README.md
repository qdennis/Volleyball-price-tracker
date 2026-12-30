# Volleyball Price Tracker

Volleyball Price Tracker is a web app that takes volleyball price data from a variety of websites and compares them across one another to find the best deals for different types of volleyballs (e.g. V200W, V5M5000). 

## Requirements

Git and Node.js 24 or newer. Check if you have both by running `git --version` and `node --version`.

Git download: https://git-scm.com/install/

Node.js download: https://nodejs.org/en/download

## Installation and running the program

1. Download docker desktop: https://www.docker.com/products/docker-desktop/
2. Clone the repository using `git clone https://github.com/qdennis/Volleyball-price-tracker`.
3. Enter the cloned repository using `cd Volleyball-price-tracker`.
4. Install the packages using `npm install`.

    ### Database setup (first time only):
    - Copy the example file using `cp .env.example .env`.
    - Add the database password from `compose.yaml` and put it into the `.env` file.
    - Start PostgreSQL using `docker compose up -d` in terminal.
    - Create the tables in the database by typing `docker compose exec -T db psql -U volleyball -d volleyball < db/schema.sql`

5. Ensure the database is running using: `docker compose up -d`
6. To get the latest prices, type `npm start` in the terminal.
7. To start the API, do `npm run api` and to access the json information, open http://localhost:3000/products in your browser.
8. To test the program use `npm test` to see if the program is running as expected.

## Current status

- App is currently a work in progress and is able to fetch live prices of volleyballs from one website (Marchants) and stores the price history into PostgreSQL.





