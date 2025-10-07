const express = require("express");
const cors = require("cors");
const axios = require("axios");
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

const OPENWEATHER_API_KEY = "1f2642862246ef9c3c49825c2b8409c5";

app.use(cors());

app.get("/weather", async (req, res) => {
  const address = req.query.address;

  if (!address) {
    return res.status(400).json({ message: "please provide city name" });
  }

  try {

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: address,
          appid: OPENWEATHER_API_KEY,
          units: "metric"
        }
      }
    );

    const data = response.data;
    console.log(response.data);
    

    const result = {
      location: data.name,
      forecast: data.weather[0].description,
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      wind_speed: data.wind.speed
    };

    res.json(result);

  } catch (error) {
    if (error.response) {
    const status = error.response.status;

    if (status === 404) {
      return res.status(404).json({ error: "City not found" });
    }

    if (status === 401) {
      return res.status(401).json({ error: "Invalid or missing API key" });
    }

   
    return res.status(status).json({
      error: error.response.data.message || "OpenWeather API error"
    });
  }
   
     console.error("Unexpected error:", error.message);
  res.status(500).json({ error: "Unable to fetch weather data" });

  }
});

app.listen(port, () => {
  console.log(`✅ Real Weather API running at http://localhost:${port}`);
});
