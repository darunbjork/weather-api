import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdte, setLastUpdate] = useState(null);

  const API_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true";

  const fetchData = async () => {
    setLoading(true);

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      setData([data.current_weather]);
      setLastUpdate(new Date().toLocaleTimeString());
      setLoading(false);
    } catch (error) {
      console.log("Fetching data failed", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <h1>Weaher API</h1>
      <button onClick={fetchData}>Fetch data</button>
      {lastUpdte && <p>Last Update: {lastUpdte}</p>}
      {loading && <p>Loading...</p>}
      {!loading && (
        <div>
          <p>Found {data.length}</p>
          {data.map((name) => (
            <div>
              <p>{name.time}</p>
              <p>Temperature: {name.temperature}</p>
              <p>Wind Speed: {name.windspeed}</p>
              <p>Time: {new Date(name.time).toLocaleTimeString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
