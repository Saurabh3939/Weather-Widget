import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { getWeatherData } from "./server.js";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    console.log(city);
    try {
      const newInfo = await getWeatherData(city);
      updateInfo(newInfo);
      setCity("");
    } catch (err) {
      setError(true);
    }
  };
  const handleChange = (e) => {
    setCity(e.target.value);
    if (error) {
      setError(false);
    }
  };
  return (
    <div className='SearchBox'>
      <form onSubmit={handleSubmit}>
        <TextField
          id='city'
          label='City Name'
          variant='outlined'
          required
          fullWidth
          value={city}
          onChange={handleChange}
          error={error}
        />
        <Button variant='contained' fullWidth type='submit'>
          Search
        </Button>
        {error && <p style={{ color: "red" }}>No Such Place Exists</p>}
      </form>
    </div>
  );
}
