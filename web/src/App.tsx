import { useEffect, useState } from "react";

type Ball = {
  id: number;
  name: string;
  store: string;
  price_cents: number;
  link: string;
};

function App() {
  const[balls, setBalls] = useState<Ball[]>([]);
  const[error, setError] = useState("");
  const[loading, setLoading] = useState(true);
  
  useEffect(() => {
      async function loadBalls() {
        const response = await fetch("/products")
        if (!response.ok) {
          setError("Could not retrieve prices right now. Try again later.");
          setLoading(false);
          return;
        }
        const data: Ball[] = await response.json();
        data.sort((a, b) => a.price_cents - b.price_cents);
        setBalls(data);
        setLoading(false)
      }
      loadBalls();
  }, []);

  return (
    <main>
      <header className="menu">
        <span className="menu-name">Volleyball price tracker</span>
        <nav>
          <a href="/">Volleyballs</a>
        </nav>
      </header>
      <h1>Volleyballs</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {balls.map((ball)=> (
        <div key={ball.id}>
          <h2>{ball.name}</h2>
          <p>Sold at {ball.store}</p>
          <p>${(ball.price_cents / 100).toFixed(2)}</p>
          <a href = {ball.link} target="_blank" rel="noreferer">View at {ball.store}</a>
        </div>
      ))}
    </main>
  );
}

export default App;