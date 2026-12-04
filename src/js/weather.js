const getCoordonnees= async (cityName)=>{
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=100&language=en&format=json`)
    const data = await res.json()
    const results = data.results.find((result)=>result.country=="Morocco")

    return { 
        name:results.name,
        latitude : results.latitude,
        longitude : results.longitude
     }
}

const getcitis = async ()=>{
    const res = await fetch("https://countriesnow.space/api/v0.1/countries/cities",{
         method: "POST",
         headers: {
               "Content-Type": "application/json"
                },
        body:JSON.stringify({"country": "Morocco"})
    })
    const data = await res.json()

    return data.data
}


const getWeather = async (cityName)=>{
    const Coordonnees = await getCoordonnees(cityName);
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${Coordonnees.latitude}&longitude=${Coordonnees.longitude}&current=precipitation_probability,wind_speed_10m,relative_humidity_2m&hourly=temperature_2m&forecast_hours=1&relative_humidity_2m&`)
    const data = await res.json()
    console.log(data)
    return {
        time : data.current.time,
        precipitation_probability : data.current.precipitation_probability,
        humidity : data.current.relative_humidity_2m,
        windSpeed : data.current.wind_speed_10m,
        temperature : data.hourly.temperature_2m,
    }
}


const fillselectWithCitis = async ()=>{


    try {
        const viles = await getcitis()
    const vilelist = document.getElementById("vile")
    
    viles.forEach(vile => {
        const option = document.createElement('option')
        option.className="text-black"
        option.value = vile
        option.textContent=vile
        vilelist.appendChild(option)
    });
    } catch (error) {
       document.getElementById("watherCard").hidden= true
      const spinner = document.getElementById("spinner")
      spinner.classList.remove("hidden")
        spinner.innerHTML = `
        <p class="text-5xl"> no conection  </p >`
    }




}

const displaywether = async(e)=>{
    try {
        const watherCard = document.getElementById("watherCard")
    watherCard.classList.add("hidden")
    const spinner = document.getElementById("spinner")
    spinner.classList.remove("hidden")
    const Weather = await getWeather(e.target.value)
    const precipitation = document.getElementById("precipitation")
    precipitation.textContent = Weather.precipitation_probability+" %"
    const Humidite = document.getElementById("Humidité")
    Humidite.textContent = Weather.humidity+" %"
    const temp = document.getElementById("temp")
    temp.textContent = Weather.temperature
    const wind = document.getElementById("wind")
    wind.textContent = Weather.windSpeed
    const date = document.getElementById("time")
    date.textContent = Weather.time.split("T")[0]+" "+Weather.time.split("T")[1]  
    watherCard.classList.remove("hidden")
    spinner.classList.add("hidden")
    const advice = document.getElementById("advice")
    .textContent =  Weather.precipitation_probability > 10 ? "N'oublie pas ton parapluie !" 
                    :  Weather.temperature >29 ? "N'oublie pas de rester hydraté."
                    :  Weather.temperature <20 ? "N'oublie pas ton manteau." :  "it a beautiful day"
    } catch (error) {
        
    }

    } 




const addonChangelis = ()=>{
    const vilelist = document.getElementById("vile")
    
    vilelist.addEventListener("change",displaywether)

}


export {getWeather,getcitis,fillselectWithCitis,addonChangelis}