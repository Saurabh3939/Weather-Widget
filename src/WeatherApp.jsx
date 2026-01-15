import { useEffect, useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css";
import { getWeatherData } from "./server.js";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);

  useEffect(() => {
    const getInitialData = async () => {
      try {
        const data = await getWeatherData("Mumbai");
        setWeatherInfo(data);
      } catch (err) {
        console.log("Initial Error", err.message);
      }
    };
    getInitialData();
  }, []);

  const updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center" }} className='WeatherApp'>
      <h1>Weather App</h1>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
