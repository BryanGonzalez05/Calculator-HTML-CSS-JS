const display = document.getElementById("Display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button =>{
    button.addEventListener("click" , () =>{
        const value = button.textContent;

        if(value ==="C"){
            display.value = "";
        }
        else if(value ==="="){
            try{
            const result = eval(display.value)
            if(result === Infinity){
                display.value = "Error";   
            }
            else{
                display.value = result;
            }
            }
            catch{
                display.value = "Error";
            }
        } 
        else if(value === "+/-"){
            // gets the sigh of the last number inputed 
            const match = display.value.match(/(-?\d+\.?\d*)$/);
            if(match) {
                const number = match[0];
                const flipped = number.startsWith('-') ? number.slice(1) : "-" + number;
                display.value = display.value.slice(0, -number.length) + flipped;
            }
        }
        else{
            display.value += value;
            display.scrollLeft = display.scrollWidth;
        }     
    });
});