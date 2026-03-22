const key = "YOUR_API_KEY"; // put your API key

// 👉 Save city (home.html)
function saveCity() {
  let city = document.getElementById("city").value;

  if (city == "") {
    alert("Enter city name");
    return;
  }

  localStorage.setItem("city", city);
  window.location = "weather.html";
}


// 👉 Show current weather (weather.html)
function getWeather() {
  let city = localStorage.getItem("city");

  fetch("https://api.openweathermap.org/data/2.5/weather?q=" 
  + city + "&appid=" + key + "&units=metric")
  
  .then(response => response.json())
  .then(data => {
    document.getElementById("result").innerHTML =
      "<h3>" + data.name + "</h3>" +
      "<p>Temp: " + data.main.temp + " °C</p>" +
      "<p>" + data.weather[0].main + "</p>";
  });
}


// 👉 Show forecast (forecast2.html)
function getForecast() {
  let city = localStorage.getItem("city");

  fetch("https://api.openweathermap.org/data/2.5/forecast?q=" 
  + city + "&appid=" + key + "&units=metric")
  
  .then(response => response.json())
  .then(data => {
    let output = "";

    for (let i = 0; i < 5; i++) {
      output +=
        "<p>" + data.list[i].dt_txt + " : " +
        data.list[i].main.temp + " °C</p>";
    }

    document.getElementById("forecast").innerHTML = output;
  });
}


// 👉 Auto run
if (document.getElementById("result")) {
  getWeather();
}

if (document.getElementById("forecast")) {
  getForecast();
}