import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const FetchData = () => {
  const [fetchedData, setFetchedData] = useState([]);
  const [showGames, setShowGames] = useState(false);
  const check = localStorage.getItem("wentBack");

  useEffect(() => {
    const controller = new AbortController();
    async function fetchData() {
      try {
        const res = await fetch("https://steamlike-backend-lsek.onrender.com/games", {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Failed to fetch data" + res.status);
        } else {
          setFetchedData(await res.json());
        }
        if (check === "true") {
          setShowGames(true);
          localStorage.setItem("wentBack", "false");
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }
    fetchData();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <h1>Steam(like)</h1>
      <button
        className="getGamesBtn"
        onClick={() => {
          setShowGames((prev) => !prev);
        }}
      >
        {showGames ? "Hide Games" : "Show Games"}
      </button>
      {showGames && (
        <div className="gamesStyle">
          <span className="headerCell">Name</span>
          <span className="headerCell">Tags</span>
          <span className="headerCell">Dev</span>
          <span className="headerCell">Price</span>
          {fetchedData.map((game) => {
            return (
              <React.Fragment key={game.id}>
                <Link
                  to={`/games/${game.id}`}
                  className="gridCell"
                  style={{ color: "white" }}
                >
                  {game.nome}
                </Link>
                <span className="gridCell">{game.tags.join(", ")}</span>
                <span className="gridCell">{game.sviluppatore}</span>
                <span className="gridCell">{game.prezzo}$</span>
              </React.Fragment>
            );
          })}
        </div>
      )}
    </>
  );
};

export default FetchData;
