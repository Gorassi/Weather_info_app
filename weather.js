getWeather('Moscow')

async function getWeather(city) {
    const response = await fetch(
        'https://api.openweathermap.org/data/2.5/weather?q=' +
            city +
            '&APPID=0396885de5299fad7a5f25d3b7840ea8'
    )
        .then((res) => res.json())
        .then((res) => {
            if (res.cod !== 200) {
                alert(res.message)
            } else {
                showWeather(res)
            }
        })
        .catch((err) => {
            console.log(err)
            alert(err.message)
        })
}

function showWeather(res) {
    document.getElementById('city').innerText = res.name
    document.getElementById('temp').innerText =
        '' + Math.round(res.main.temp - 273) + '°C'
    document.getElementById('humidity').innerText = res.main.humidity + ' %'
    document.getElementById('wind').innerText = res.wind.speed + ' м/с'
    document.getElementById('image').src =
        'IMG/' + res.weather[0].icon + '@2x.png'
}

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault()
    const input = document.querySelector('input')
    getWeather(input.value.trim())
    // console.log(input.value.trim())
})
