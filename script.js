const buttonsE1= document.querySelectorAll("button");
const inputfieldE1=document.getElementById("result");

for(let i=0;i<buttonsE1.length;i++){
    buttonsE1[i].addEventListener("click",()=>{
        const buttonvalue=buttonsE1[i].textContent;
        if(buttonvalue==="C"){
            clearResult()
        }
        else if(buttonvalue==="="){
            calculateResult()
        }
        else{
            appendValue(buttonvalue);
        }
    })
}
function clearResult(){
    inputfieldE1.value ="";

}
function calculateResult(){
   try{ inputfieldE1.value=eval(inputfieldE1.value);}catch{inputfieldE1.value="Error"}

}
function appendValue(buttonvalue){
    inputfieldE1.value += buttonvalue;

}