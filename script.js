let lastCalculation;
function calculate(calculation){


    const number1= parseFloat(document.getElementById("num1").value);
    const number2= parseFloat(document.getElementById("num2").value);
    

    let result="";
    

 if (isNaN(number1)  || isNaN (number2)) {
 result= "Please enter valid numbers";

  } else {
    switch (calculation) {
        case "add":
            result= ` ${number1 + number2}`;

        break;
        case "subtract":
            result =`${number1 -number2}`;

            break;

     case "multiply":
        result= `${number1 * number2}`;
        break;
        case "divide":
            if( number2 ===0){
                result="Can't be divided by 0";
            
            }else {

        result= `${number1 / number2}`;
        

    }
    break;
    case "percent":
            result= ` ${(number1/ 100) * number2}`;
            break;
    default:
        result= "unknown calculation"

        
        

}
  
}

    document.getElementById("result").placeholder = result;

}



document.getElementById("add").addEventListener("click",() => { lastCalculation ="add"});
document.getElementById("subtract").addEventListener("click",() =>{ lastCalculation ="subtract"});
document.getElementById("multiply").addEventListener("click", ()=> { lastCalculation="multiply"});
document.getElementById("divide").addEventListener("click", ()=> { lastCalculation ="divide"});
document.getElementById("equal").addEventListener("click",()=> calculate(lastCalculation));
document.getElementById("percent").addEventListener("click", ()=> {lastCalculation="percent"});
document.getElementById("cancel").addEventListener("click",()=>{
    document.getElementById("num1").value="";
    document.getElementById("num2").value="";
        document.getElementById("result").placeholder = "Result:";

});

