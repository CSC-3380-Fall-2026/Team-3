import type { Game } from "../components/SearchPage";
import { useEffect, useState } from "react";
import { getData } from "../api";

type GamePlayerStats = {
  player_id: string;
  player_name: string;
  game_id: string;
  team_abbr: string | null;
  passing_yards: number | null;
  passing_tds: number | null;
  passing_interceptions: number | null;
  rushing_yards: number | null;
  rushing_tds: number | null;
  receptions: number | null;
  receiving_yards: number | null;
  receiving_tds: number | null;
  fumbles_lost: number | null;
  season?: number;
  week?: number;
  game_date?: string | null;
  home_team?: string;
  away_team?: string;
  game_type?: string;
};

type GameProfileResponse = {
  stats: GamePlayerStats[];
};

type ESPN = {
  playerId: string;
  playerName: string;
  teamAbbr: string;
  statType: string;
  stats: Record<string, string | number | null>;
}

type ESPNResponse = {
  players: ESPN[];
}

function GamePage({ game, onSelectGame }: { game: Game | null; onSelectGame: (Game: Game | null) => void }) {
  const [games, setGames] = useState<Game[]>([]);
  const [stats, setStats] = useState<GamePlayerStats[]>([]);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("2026");
  const [week, setWeek] = useState("live");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGames() {
      setLoading(true);
      setError("");
      let endpoint = "/games/live";
      if (week !== "live") {
        endpoint = `/games/history?season=${season}&week=${week}`
      }
      try {
        const data = await getData<Game[]>(endpoint);
        if (active) {
          setGames(data);
        }
      } catch {
        if (active) {
          setError("Unable to load games. Please try again later.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGames();

    return () => {
      active = false;
    };
  }, [season, week]);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      if (game === null) {
        return;
      }
      setStatsLoading(true);
      setStatsError("");
      setStats([]);
      try {
        if(game.eventId.includes("_")){
        const data = await getData<GameProfileResponse>(`/games/${encodeURIComponent(game.eventId)}/stats`);
        if (active) {
          setStats(data.stats);
        }
      }else {
        const data = await getData<ESPNResponse>(`/games/${encodeURIComponent(game.eventId)}/players`);
        if (active) {
          const offPlayers = data.players.filter (player => player.statType === "passing" || player.statType === "rushing" || player.statType === "receiving")
          const cvPlayers = offPlayers.map((player) => ({
            player_id: player.playerId,
            player_name: player.playerName,
            game_id: game.eventId,
            team_abbr: player.teamAbbr,
            passing_yards: player.statType === "passing" &&
            player.stats.YDS != null
            ? Number(player.stats.YDS)
            :null,
            passing_tds: player.statType === "passing" &&
            player.stats.TD != null
            ? Number(player.stats.TD)
            :null,
            passing_interceptions: player.statType === "passing" &&
            player.stats.INT != null
            ? Number(player.stats.INT)
            :null,
            rushing_yards: player.statType === "rushing" &&
            player.stats.YDS != null
            ? Number(player.stats.YDS)
            :null,
            rushing_tds: player.statType === "rushing" &&
            player.stats.TD != null
            ? Number(player.stats.TD)
            :null,
            receptions: player.statType === "receiving" &&
            player.stats.REC != null
            ? Number(player.stats.REC)
            :null,
            receiving_yards: player.statType === "receiving" &&
            player.stats.YDS != null
            ? Number(player.stats.YDS)
            :null,
            receiving_tds: player.statType === "receiving" &&
            player.stats.TD != null
            ? Number(player.stats.TD)
            :null,
            fumbles_lost: null,
          }))
          setStats(cvPlayers);
        }
      }
      } catch {
        if (active) {
          setStatsError("Unable to load games. Please try again later.");
        }
      } finally {
        if (active) {
          setStatsLoading(false);
        }
      }
    }

    loadStats();

    return () => {
      active = false;
    };
  }, [game]);
  const passingStats = stats.filter((game) => (game.passing_yards ?? 0) !== 0 || (game.passing_tds ?? 0) !== 0 || (game.passing_interceptions ?? 0) !== 0).sort((a, b) => (b.passing_yards ?? 0) - (a.passing_yards ?? 0))
  const rushingStats = stats.filter((game) => (game.rushing_yards ?? 0) !== 0 || (game.rushing_tds ?? 0) !== 0).sort((a, b) => (b.rushing_yards ?? 0) - (a.rushing_yards ?? 0))
  const receivingStats = stats.filter((game) => (game.receiving_yards ?? 0) !== 0 || (game.receptions ?? 0) !== 0).sort((a, b) => (b.receiving_yards ?? 0) - (a.receiving_yards ?? 0))
  const filteredGames = games.filter((game) =>
    game.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
    game.awayTeam.toLowerCase().includes(search.toLowerCase()));

  if (game === null) {
    return (
      <section className="games">
        <h2>Games</h2>
        <select
          id="season"
          value={season}
          onChange={(event) => {
            setSeason(event.target.value);
          }}
        >
          <option>2026</option>
          <option>2025</option>
          <option>2024</option>
          <option>2023</option>
          <option>2022</option>
          <option>2021</option>
          <option>2020</option>
        </select>
        <select
          id="week"
          value={week}
          onChange={(event) => {
            setWeek(event.target.value);
          }}
        >
          <option value={"live"}>Current Week</option>
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
          <option>6</option>
          <option>7</option>
          <option>8</option>
          <option>9</option>
          <option>10</option>
          <option>11</option>
          <option>12</option>
          <option>13</option>
          <option>14</option>
          <option>15</option>
          <option>16</option>
          <option>17</option>
          <option>18</option>
        </select>
        <input
          type="text"
          placeholder="Search games"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {loading ? (
          <p role="status">Loading games...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : filteredGames.length === 0 ? (
          <p role="status">No games found.</p>
        ) : (
          filteredGames.map((game) => (
            <button
              key={game.eventId}
              type="button"
              onClick={() => onSelectGame(game)}
            >
              {game.status} - {game.awayTeam} {game.awayScore} vs {game.homeTeam} {game.homeScore}
            </button>
          ))
        )}
      </section>)
  }
  return (
    <div className="profile-page">
      <button className="game-back-button" onClick={() => onSelectGame(null)}>Back to All Games </button>
      <header className="game-scoreboard">
        <div>
          <h2>{game.awayTeam}</h2>
          <h1>{game.awayScore}</h1>
        </div>
        <div>
          <h2>{game.status.toUpperCase()}</h2>
        </div>
        <div>
          <h2>{game.homeTeam}</h2>
          <h1>{game.homeScore}</h1>
        </div>
      </header>
      {statsLoading ? (
        <p role="status">Loading stats...</p>
      ) : statsError ? (
        <p role="alert">{statsError}</p>
      ) : stats.length === 0 ? (
        <p role="status">No stats are available yet for this game.</p>
      ) : (<>
        <section className="profile-section">
          <h2>Passing Stats</h2>

          {passingStats.length === 0 ? (
            <p>No game history is available.</p>
          ) : (
            <div className="profile-table-wrapper">
              <table className="profile-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Team</th>
                    <th>Passing Yards</th>
                    <th>TDs</th>
                    <th>INTs</th>
                  </tr>
                </thead>
                <tbody>
                  {passingStats.map((game) => (
                    <tr key={`${game.game_id}-${game.player_id}`}>
                      <td>{game.player_name}</td>
                      <td>{game.team_abbr}</td>
                      <td>{game.passing_yards}</td>
                      <td>{game.passing_tds}</td>
                      <td>{game.passing_interceptions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="profile-section">
          <h2>Rushing Stats</h2>
          {rushingStats.length === 0 ? (
            <p>No game history is available.</p>
          ) : (
            <div className="profile-table-wrapper">
              <table className="profile-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Team</th>
                    <th>Rushing Yards</th>
                    <th>TDs</th>
                  </tr>
                </thead>
                <tbody>
                  {rushingStats.map((game) => (
                    <tr key={`${game.game_id}-${game.player_id}`}>
                      <td>{game.player_name}</td>
                      <td>{game.team_abbr}</td>
                      <td>{game.rushing_yards}</td>
                      <td>{game.rushing_tds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="profile-section">
          <h2>Receiving Stats</h2>
          {receivingStats.length === 0 ? (
            <p>No game history is available.</p>
          ) : (
            <div className="profile-table-wrapper">
              <table className="profile-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Team</th>
                    <th>Receptions</th>
                    <th>Receiving Yards</th>
                    <th>Receiving TDs</th>
                  </tr>
                </thead>
                <tbody>
                  {receivingStats.map((game) => (
                    <tr key={`${game.game_id}-${game.player_id}`}>
                      <td>{game.player_name}</td>
                      <td>{game.team_abbr}</td>
                      <td>{game.receptions}</td>
                      <td>{game.receiving_yards}</td>
                      <td>{game.receiving_tds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>)}
    </div>
  );
}


export default GamePage;
