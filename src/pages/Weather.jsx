import { useState } from "react";
export default function Weather() {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);
    const API_KEY = "5ed78328d9a8cd7d1997994318c405bd ";
    const getWeather = async () => {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"5ed78328d9a8cd7d1997994318c405bd"}&units=metric`
    );
        const result = await res.json();
    setData(result);
};
return (
    <div>
            <h2>Weather Page</h2>
        <input type="text" placeholder="Enter city" onChange={(e) => setCity(e.target.value)}/>

    <button onClick={getWeather}>
        Search
        </button>
    
    {data && (
        <div className="output">
            <h3>{data.name}</h3>
            <p>Temperature: {data.main.temp} °C</p>
            <p>Weather: {data.weather[0].description}</p>
            <p>Humidity: {data.main.humidity}%</p>
        </div>
    )}
</div>
);
}