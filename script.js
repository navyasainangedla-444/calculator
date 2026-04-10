let screen = document.querySelector(".screen");
let buttons = document.querySelectorAll("button");

let input = "";

buttons.forEach((btn)=>{
    btn.addEventListener("click",()=>{

        let value = btn.textContent;

        if(value === "C"){
            input = "";
            screen.textContent = "0";
        }
        else if(value === "="){
            try{
                input = eval(input);
                screen.textContent = input;
            }
            catch{
                screen.textContent = "Error";
                input = "";
            }
        }
        else{
            input += value;
            screen.textContent = input;
        }

    });
});