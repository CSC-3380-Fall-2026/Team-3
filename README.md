# SmartBet: Team 3
Project Manager: Dominic Thriffiley (dthriffiley)\
Communications Lead: Lucas Gaudiosi (LucasGaudiosi)\
Git Master: DeJohn Thompson (DeJohn-T)\
Design Lead: Michael Vocke (MichaelVocke)\
Quality Assurance Tester: Anthony Lee (antwonytony)

## About Our Software
SmartBet is a sports analytics website for researching live NFL games, comparing sportsbook odds, and making fantasy football lineup decisions. Our goal is to give users access to historical performance data and situational analysis in one place, without a paywall.

Users are able to compare a player’s current game performance with similar situations from previous games. These comparisons will show historical outcomes, estimated probabilities, and how often the player finished above or below a given betting line. Users can ask the chatbot questions about players, teams, and games. SmartBet also compares player prop lines and odds across sportsbooks through the optional player props API.

For fantasy football, SmartBet includes a Start-Sit tool that compares players using historical fantasy points calculated with the user's selected scoring format.

## Core Features

Live and Historical NFL Data
- View live scores and player statistics.
- Search for players, teams, and games.
- Explore historical NFL data from nflverse.
- Compare available player prop lines and odds through the optional sportsbook API.

Sports Data Chatbot and Situational Prediction Engine
- Ask questions about NFL players, games, and historical performance.
- Compare current player statistics with similar situations from past games.
- Review the range of final outcomes from those comparable situations.
- Review historical over/under frequencies and estimated probabilities for a selected stat line.

Fantasy Football Start-Sit Tool
- Compare up to five players.
- Choose Standard, Half-PPR, or Full PPR scoring.
- Calculate fantasy points from past game stats using the selected scoring format.
- Rank players by their average fantasy points to help with lineup decisions.

Potential Future Features
- Support for additional sports and leagues.
- Pregame and long-term betting analysis.
- Social media sharing.
- Full fantasy roster and league analysis.

**Responsible Gambling**
SmartBet will provide statistical analysis for informational purposes. Historical results and projections do not guarantee future outcomes. We plan to include responsible gambling reminders throughout the site.


## Platforms Tested On

- macOS (MacBook)
- Debian 13 Linux (x86-64)
  
## Important Links

- [Kanban Board](https://github.com/users/dthriffiley/projects/1/views/1)
- [Design Mockups](https://github.com/CSC-3380-Fall-2026/Team-3/commit/66a8251647281643278057a807cafa27f5bedf36)
- [Code Standards and ESLint Configuration](frontend/eslint.config.ts)

### Dependencies

Install [Git](https://git-scm.com/downloads) and [Node.js 24.22.3](https://nodejs.org/dist/v24.22.3/). The Node.js installer includes npm. The local setup was tested with Git 2.56.1, Node.js 24.22.3, and npm 11.21.3.

Open a new terminal and check your versions:

```sh
git --version
node --version
npm --version
```

- **Backend** — Express 5.3.0, better-sqlite3 12.11.1, csv-parse 7.0.3, TypeScript 5.9.3, and ts-node 10.9.2. See the [backend lockfile](backend/package-lock.json) for the full list.
- **Frontend** — React and React DOM 19.3.0, Vite 8.3.2, and TypeScript 6.0.3. See the [frontend lockfile](frontend/package-lock.json) for the full list.

npm installs the frontend and backend packages during setup. Any text editor works. No IDE extensions or paid tools are required.

## How to Run Dev and Test Environment
### Clone and Install

Open a terminal in the folder where you want to save the project. Run these commands in order:

```sh
git clone https://github.com/CSC-3380-Fall-2026/Team-3.git
cd Team-3
npm ci --prefix backend
npm ci --prefix frontend
```

The last two commands install the exact package versions listed in the backend and frontend lockfiles.

### Run the Project

Open two terminals in the `Team-3` folder. Leave both running while you use the app.

**Terminal 1 — Backend**

```sh
npm run dev --prefix backend
```

Wait for `Server running on port 3000`. Open [http://localhost:3000/api/test](http://localhost:3000/api/test) and check for the message `Backend is running`.

**Terminal 2 — Frontend**

```sh
npm run dev --prefix frontend
```

Open [http://localhost:5173](http://localhost:5173) or use the local URL printed by Vite. On the **NFL Data** page, search for **Patrick Mahomes** to check that the frontend can load player data from the backend.

Press **Ctrl+C** in each terminal to stop the servers.

### Database and API Setup

The repository includes `smartbet.db` in the `Team-3` folder. Keep it there so the backend can open it. You can start the app and look up historical data without installing SQLite separately, running a seed command, or entering an API key.

Live ESPN data requires internet access. To use the optional player props endpoint, set `SPORTSGAMEODDS_API_KEY` in the backend terminal before starting the server.

## APIs and Data Sources

- **nflverse** — Historical NFL play-by-play data.
- **ESPN API** — Live NFL game data and scores.
- **SportsGameOdds** — Sportsbook lines and odds for the optional player props endpoint.
