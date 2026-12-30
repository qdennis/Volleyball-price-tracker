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
7. To start the API, do `npm run api`. Check if it is working by going to `http://localhost:3000/products`.
8. Open a second terminal because the API has to keep running.
9. Go into the website's folder using `cd web` and then install packages using `npm install`.
10. Get the website running using: `npm run dev` and open the provided link which should be `http://localhost:5173` in your browser.

## Testing

To test if the parser is functional, run `npm test` in the main file which should be volleyball-price-tracker

## Current status

This app fetches live prices from one store (Marchants), saves the price history in PostgreSQL and shows the latest prices on a React page. 





