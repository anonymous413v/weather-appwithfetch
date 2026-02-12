let input = document.querySelector(".input")

let btn = document.querySelector(".buttons")
let displayer = document.querySelector(".result")


btn.addEventListener("click",function(){
    
    let value = input.value 
    if(value == ""){
        displayer.innerHTML += `write an valid value`
    return
}
const APIKey =`e332fbcc4c517635f8c16611e0c27a93`
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${APIKey}&units=metric`)
.then(function(response){
    return response.json()
})
.then(function(data){
    if(data.cod === "404"){
        displayer.innerHTML = "City not found"
    }
    displayer.innerHTML =`
    <h3>${data.name}</h3>
    <p>it feels like ${data.main.feels_like}</p>
    <p>temp outside ${data.main.temp}</p>
    <p>minimum temp ${data.main.temp_min}</p>
     <p>maximum temp ${data.main.temp_max}</p> `

})
    .catch(function(error){
        displayer.innerHTML = "Something went wrong ⚠"
        console.log(error)
    })

}) 