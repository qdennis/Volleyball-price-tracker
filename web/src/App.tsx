import { useEffect, useState } from "react";

type Ball = {
  id: number;
  name: string;
  store: string;
  price_cents: number;
};

function App() {
  const[balls, setBalls] = useState<Ball[]>([]);
  
  useEffect(() => {
      async function loadBalls() {
        const response = await fetch("/products")
        const data = await response.json();
        setBalls(data);
      }
      loadBalls();
  }, []);

  return (
    <main>
      <h1>Volleyball Price Tracker</h1>
      {balls.map((ball)=> (
        <div key={ball.id}>
          <h2>{ball.name}</h2>
          <p>Sold at {ball.store}</p>
          <p>${(ball.price_cents / 100).toFixed(2)}</p>
        </div>
      ))}
    </main>
  );
}

export default App;