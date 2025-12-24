import React, { useEffect, useState } from "react";
import { FaWind } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
const WeatherApp = () => {
  const [weather, setweather] = useState(null);
  const [city, setcity] = useState("");
  const submitHandler = async () => {
    try {
      const res = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=0472e4f6dc9c47ea93f202512250507&q=${city}&aqi=no`
      );
      if (!res.ok) {
        alert("Enter Correct Location");
        return;
      }
      const jsondata = await res.json();
      setweather(jsondata);
      console.log(weather);
    } catch (error) {}
  };

  return (
    <div className="min-h-[50vh] p-5 rounded-lg my-[3rem] shadow-xl shadow-green-150 flex flex-col gap-5 bg-gradient-to-br from-[#004D40] via-[#00695C] to-[#004D40]">
      <h1 className="text-4xl font-bold text-center text-[#F5E5E0] ">
        WeatherKnow.Com
      </h1>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1 text-xl ">
          <h1 className="font-semibold text-[#EED2CC]">Enter City Name</h1>
          <input
            onChange={(e) => {
              setcity(e.target.value);
            }}
            type="text"
            value={city}
            placeholder="e.g London,etc"
            className="border-2 p-2 border-[#6C9A8B] rounded-lg outline-none focus:border-[#84c5b1] text-[#84c5b1]"
          />
        </div>
        <button
          onClick={submitHandler}
          className="bg-[#84c5b1] text-[#004D40] font-bold p-2 cursor-pointer rounded-md hover:bg-[#628C7E] hover:text-[#FBF7F4]  "
        >
          Check Weather
        </button>
      </div>
      <div className="">
        {weather ? (
          <div className="bg-[#6C9A8B] p-4 rounded-xl text-[#FBF7F4] shadow-inner ">
            <div className="flex flex-col justify-center gap-0 items-center">
              <h2 className="text-xl font-bold">
                {weather.location.name}, {weather.location.region},{" "}
                {weather.location.country}
              </h2>
              <img
                className="min-h-[7rem]"
                src={weather.current.condition.icon}
                alt="Weather Icon"
              />
            </div>
            <div className="flex  justify-center">
              <h3 className="text-6xl font-bold">
                {" "}
                {weather.current.temp_c}<span className="text-5xl">°C</span>
              </h3>
              <div className="flex "></div>
            </div>
            <p className="flex justify-center text-lg font-semibold">
              {weather.current.condition.text}
            </p>
            <div>
              <div className="flex justify-between text-md pt-2 border-t border-[#white] my-1">
                <div className="wind flex  items-center">
                  <FaWind />
                  <p>Wind: {weather.current.wind_kph} Km/h</p>
                </div>
                <div className="humidity flex   items-center">
                  <WiHumidity className="text-xl" />
                  <p>Humidity: {weather.current.humidity}%</p>
                </div>
              </div>
              <div className="flex justify-center">
                <p className="font-semibold">
                  Feels Like: {weather.current.feelslike_c}°C{" "}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-[#FBF7F4] text-xl">
            Enter Location To Check Weather.
          </p>
        )}
      </div>
    </div>
  );
};
export default WeatherApp;
