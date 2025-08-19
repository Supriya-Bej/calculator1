let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll('button');


// To store result we take a empty string
let string = "";

// We need all buttons so we create a array
let arr = Array.from(buttons); //It gives aarray of buttons
arr.forEach(button =>{
    button.addEventListener("click",function(e){//If anyone click on button then this "e" function would be pass
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value = string;
        }
        else if(e.target.innerHTML == 'AC'){
            string ="";
            input.value = string;
        }
        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1);
            input.value = string;
        }
        else{
            string += e.target.innerHTML;
        input.value = string;
        }
    })
})