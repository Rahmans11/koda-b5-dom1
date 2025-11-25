const converter3 = document.querySelector("#converter");

converter3.addEventListener("submit", function(event){
    event.preventDefault();
    
    const input = document.getElementById("input-celcius");
    let inputValue = input.value

    let convertValueReamur = document.querySelector("#converted-value-reamur");

    let reamur = inputValue * 0.8;

    convertValueReamur.textContent = `${reamur}`
})