import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./features/weatherSlice";

export default function App() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const { weatherData, loading, error } = useSelector((state) => state.weather);

  const handleSearch = () => {
    if (city.trim()) {
      dispatch(fetchWeather(city));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-sky-200 to-blue-400 p-4">
      <h1 className="text-3xl font-bold text-black mb-6">🌤 Weather Finder</h1>

      <div className="flex gap-2 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
        />
        <button
          onClick={handleSearch}
          className="px-5 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="mt-6 text-blue text-lg">Loading...</p>}
      {error && <p className="mt-6 text-red-700">⚠️ {error}</p>}

      {weatherData && (
        <div className="mt-8 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-sm text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{weatherData.name}</h2>
          <p className="text-xl text-gray-700">{weatherData.temp}°C</p>
          <p className="text-gray-600 mt-1">💨 {weatherData.wind} km/h wind</p>
        </div>
      )}
    </div>
  );
}
