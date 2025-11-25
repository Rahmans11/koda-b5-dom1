const converter = document.querySelector("#converter");

converter.addEventListener("submit", function(event){
    event.preventDefault();
    
    const input = document.getElementById("input-celcius");
    let inputValue = input.value

    let convertValueFarenheit = document.querySelector("#converted-value-farenheit");

    let farenheit = (inputValue * 9/5) + 32;

    convertValueFarenheit.textContent = `${farenheit}`

})