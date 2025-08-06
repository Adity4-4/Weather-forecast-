   const API_KEY="94b6abab47a2263f1fc861b7ac3f5f1c";
        const apiUrl="https://api.openweathermap.org/data/2.5/weather?q=";

        const searchBox =document.querySelector("#city_input");
        // const city=searchBox.value;
        // searchBox.value
        const searchBtn =document.querySelector(".search button");

        async function checkWeather(query) {
            const response= await fetch(`${apiUrl}${query}&appid=${API_KEY}`);
            var data = await response.json();

           

            document.querySelector(".city").innerHTML=data.name;
            document.querySelector(".temp").innerHTML=Math.round(data.main.temp)-273+"°c";
            document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
            document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";

        }
        


        searchBtn.addEventListener("click",()=>{
            
            checkWeather(searchBox.value);
        })