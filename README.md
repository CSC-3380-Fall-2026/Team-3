# SmartBet: Team 3

## Members
Project Manager: Dominic Thriffiley (dthriffiley)\
Communications Lead: Lucas Gaudiosi (LucasGaudiosi)\
Git Master: DeJohn Thompson (DeJohn-T)\
Design Lead: Michael Vocke (MichaelVocke)\
Quality Assurance Tester: Anthony Lee (antwonytony)

## About Our Software
SmartBet is a sports analytics website for researching live NFL games and making fantasy football lineup decisions. It brings historical performance data and situational analysis together in one place without a paywall.

Users are able to compare a player’s current game performance with similar situations from previous games. These comparisons will show historical outcomes, estimated probabilities, and how often the player finished above or below a given betting line. Users can ask the chatbot questions about players, teams, and games.

For fantasy football, SmartBet includes a Start-Sit tool that compares players using historical fantasy points calculated with the user's selected scoring format.

## Core Features

Live and Historical NFL Data
- View live scores and player statistics.
- Search for players, teams, and games.
- Explore historical NFL data from nflverse.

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

## Platforms Tested On

- macOS (MacBook)
- Debian 13 Linux (x86-64)
- Windows 11
  
## Important Links

- [Kanban Board](https://github.com/users/dthriffiley/projects/1/views/1)
- [Design Mockups](https://github.com/CSC-3380-Fall-2026/Team-3/commit/66a8251647281643278057a807cafa27f5bedf36)
- [Coding Standards Reference — Google TS/JS Style Guide](https://google.github.io/styleguide/tsguide.html)
- [Coding Standards Reference — Airbnb React/JSX Style Guide](https://github.com/airbnb/javascript/tree/master/react)
- [Coding Standards Reference — SQL Style Guide](https://www.sqlstyle.guide/)

## Dependencies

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
### Downloading Dependencies (Clone and Install)

Open a terminal in the folder where you want to save the project. Run these commands in order:

```sh
git clone https://github.com/CSC-3380-Fall-2026/Team-3.git
cd Team-3
npm ci --prefix backend
npm ci --prefix frontend
```

The last two commands install the exact package versions listed in the backend and frontend lockfiles.


### Commands to Run the Project

1. In the terminal you used to install the packages, stay in the `Team-3` folder and start the backend:

   ```sh
   npm run dev --prefix backend
   ```

2. Leave that terminal running. In your browser, open [http://localhost:3000/api/test](http://localhost:3000/api/test). If you see `Backend is running`, move on to the next step.

3. Open a second terminal and navigate to the folder that contains Team-3, then run the commands below.
   
   ```sh
   cd Team-3
   npm run dev --prefix frontend
   ```

   If your second terminal already opened inside `Team-3`, skip `cd Team-3`.

4. In the second terminal, find the line labeled `Local:`. Open the URL shown on that line in your browser. This opens SmartBet.

5. Select **NFL Data**, type **Patrick Mahomes** in the search box, and click **Search**. If his player data appears, the frontend is connected to the backend.

Keep both terminals running while you use SmartBet. When you're finished, press **Ctrl+C** in each terminal to stop the servers.

### Run the Tests

From the `Team-3` folder, run the backend tests:

```sh
npm test --prefix backend
```

All 40 tests should pass.

### Database and API Setup

The repository includes `smartbet.db` in the `Team-3` folder. Keep it there so the backend can open it. You can start the app and look up historical data without installing SQLite separately, running a seed command, or entering an API key.

Live ESPN data requires internet access.

## How to Use SmartBet

### Viewing NFL Games

1. Open the URL shown on the Local: line in the frontend terminal.
2. Select **Games** in the top menu, then use the week selector to choose an NFL week.
3. Select an earlier week if you want to see completed games and final scores.

> **Week 14 at submission:** As of submission (December 9, 2026), no Week 14 games have been played, so the current week's games show as Scheduled with 0-0 scores. Choose week **13** to see final scores.

## How to Use the Chatbot

1. Open SmartBet and select **Chatbot** in the top menu.
2. Type a direct question with the player's full name, such as `Who is Tyler Shough?`
3. Click **Send**. The chatbot should return the player's name, position, and team.

Example response:

    Player: Tyler Shough
    Position: QB
    Team: New Orleans Saints

To get a stat, type the player's full name followed by the stat, such as `Patrick Mahomes passing yards`. The chatbot returns the stat with the season and week it came from. You can also click one of the suggested questions above the text box.

## APIs and Data Sources

- **nflverse** — Historical NFL play-by-play data.
- **ESPN API** — Live NFL game data and scores.
