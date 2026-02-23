//Temperature conversion program

const textbox = document.getElementById("textbox");
const toFahrengeit = document.getElementById("toFahrengeit");
const tocelsius = document.getElementById("tocelsius");
const result = document.getElementById("result");
let temp;

function convert(){
    if(toFahrengeit.checked){
       temp = Number(textbox.value);
       temp = temp * 9 / 5 + 32;
       result.textContent = temp + "°f"
    }
    else if(tocelsius.checked){
        temp = Number(textbox.value);
       temp = (temp - 32) * (5/9);
       result.textContent = temp.toFixed(1)+ "°C"
     

    }
    else{
        result.textContent = "select a unit";
    }
}