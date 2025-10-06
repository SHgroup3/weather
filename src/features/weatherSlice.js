import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchWeather = createAsyncThunk("weather/fetchWeather", async (city, { rejectWithValue }) => {
  try {
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?city=${city}&format=json`);
    const geoData = await geoRes.json();

    if (!geoData.length) return rejectWithValue("City not found");

    const { lat, lon, display_name } = geoData[0];

    // Fetch actual weather data using coordinates
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    return {
      name: display_name,
      temp: weatherData.current_weather.temperature,
      wind: weatherData.current_weather.windspeed,
      condition: weatherData.current_weather.weathercode,
    };
  } catch (err) {
    return rejectWithValue("Failed to fetch weather");
  }
});

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    weatherData: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.weatherData = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherData = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default weatherSlice.reducer;
