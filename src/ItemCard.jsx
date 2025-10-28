function ItemCard(props) {
  return (
    <div>
      <h3>Current Weather in Berlin</h3>
      <p>
        🌡️ Temperature: <strong>{props.temperature} °C</strong>
      </p>
      <p>💨 Wind Speed: {props.windspeed} km/h</p>
      <p>🕒 Time: {new Date(props.time).toLocaleTimeString()}</p>
    </div>
  );
}

export default ItemCard;
