const converter2 = document.querySelector("#converter");

converter2.addEventListener("submit", function(event){
    event.preventDefault();
    
    const input = document.getElementById("input-celcius");
    let inputValue = input.value
    let intValue = Number(inputValue);

    let convertValueKelvin = document.querySelector("#converted-value-kelvin");

    let kelvin = intValue + 273.15;

    convertValueKelvin.textContent = `${kelvin}`
})