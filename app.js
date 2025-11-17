/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let num1=''
let num2 =''
let operator=null
let waitNewNum=false
let lastOperator=false
/*------------------------ Cached Element References ------------------------*/

const displayElement=document.querySelector(".display")
const numberButtonElement=document.querySelectorAll(".button.number")
const operatorButtonElement=document.querySelectorAll(".button.operator")      
const equalsButtonElement=document.querySelector(".button.equals")     

/*----------------------------- Event Listeners -----------------------------*/
numberButtonElement.forEach(button=>{ button.addEventListener('click',numberButton)})
operatorButtonElement.forEach(operators=>{operators.addEventListener('click',operatorButton)})
equalsButtonElement.addEventListener('click',equalsButton) 
/*-------------------------------- Functions --------------------------------*/

function numberButton(event){
const buttonValue = event.target.textContent
 if (waitNewNum){
    displayElement.textContent = buttonValue
    num1=buttonValue
    num2=''
    waitNewNum=false
}
else{
     displayElement.textContent += buttonValue  
   if (operator == null) {
        num1 += buttonValue      
    } 
    else {
        num2 += buttonValue  
}
}
    lastOperator=false
}    



function operatorButton(event){
    const buttonOperator=event.target.textContent
   

    if(buttonOperator ==='C'){
        num1=''
        num2=''
        operator=null
       displayElement.textContent =''
       lastOperator=false
       waitNewNum=false

       return
    }
    if (lastOperator){
       return
    }
    if(operator!==null&&num2!==''){
        equalsButton()
    }
displayElement.textContent += buttonOperator 
      operator=buttonOperator
      lastOperator=true
      waitNewNum=false
   
}



function equalsButton (){
   const  display= displayElement.textContent
   const findNumbers=display.split(operator)
     num1=findNumbers[0]
     num2=findNumbers[1]
     let result=0

     if(num2===''){
        return
     }
    if(operator==='+'){
        result =Number(num1) + Number(num2) 
        displayElement.textContent =result 
        operator=null

        

    }
    else if(operator==='-'){
        result =Number(num1) - Number(num2) 
        displayElement.textContent =result 
        operator=null
        

    }
    else if(operator==='/'){
        if(Number(num1)===0 && Number(num2)===0){
        displayElement.textContent="Error"
         operator=null
         result=null
        return
        }
        else{
       result =Number(num1) / Number(num2) 
       displayElement.textContent =result 
       operator=null
        }
    }
    else if(operator==='*'){
        result =Number(num1) * Number(num2) 
       displayElement.textContent =result 
       operator=null
    }
     if(result!==0){
        
        num1=result.toString()
        num2=''
        waitNewNum=true
        lastOperator=false
    }
}

    

