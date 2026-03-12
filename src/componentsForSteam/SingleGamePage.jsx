import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const SingleGamePage = () => {
  const { id } = useParams();
  const [fetchedData, setFetchedData] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchGame() {
      try {
        const res = await fetch(`https://steamlike-backend-lsek.onrender.com/games/${id}`);
        setFetchedData(await res.json());
      } catch (error) {
        console.error(error);
      }
    }
    if (id) {
      fetchGame();
    }
  }, [id]);
  return (
    <>
      <h1>Steam(like)</h1>
      {fetchedData && (
        <>
          <div className="singleGame">
            <span>Name: {fetchedData.nome}</span>
            <br></br>
            <span>Tags: {fetchedData.tags.join(", ")}</span>
            <br></br>
            <span>Dev: {fetchedData.sviluppatore}</span>
            <br></br>
            <span>Price: {fetchedData.prezzo}$</span>
            <br></br>
          </div>
          <br />
          <button
            onClick={() => {
              localStorage.setItem("wentBack", "true");
              navigate(-1);
            }}
          >
            Back
          </button>
        </>
      )}
    </>
  );
};

export default SingleGamePage;
