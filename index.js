const One = document.getElementById("one");
const Two = document.getElementById("two");
const Three = document.getElementById("three");
const Four = document.getElementById("four");
const Five = document.getElementById("five");
const Six = document.getElementById("six");
const Seven = document.getElementById("seven");
const Eight = document.getElementById("eight");
const Nine = document.getElementById("nine");
const Zero = document.getElementById("zero");
const Calc = document.getElementById("calc");
const clear = document.getElementById("Clear");
const Equals = document.getElementById("equals");
const Plus = document.getElementById("plus");
const Minus = document.getElementById("minus");  
const Divide = document.getElementById("divide");
const multiply = document.getElementById("Multiply");

Calc.textContent = 0;

Equals.onclick = function()
{
    let expression = Calc.textContent;
    let numbers = expression.split(" ");
    
    


    if(numbers.at(-1) && numbers.at(-1) !== "+" && numbers.at(-1) !== "-" && numbers.at(-1) !== "*" && numbers.at(-1) !== "/")
    {

        
                
                
            for(let j = 0; j < numbers.length; j++)
            {
                if(numbers[j] == "*" || numbers[j] == "/")  
             {
                let result;
                let num1 = Number(numbers[j-1]);
                let num2 = Number(numbers[j+1]);
                if(numbers[j] == "*")
                {
                        result = (num1 * num2);
                }
                else
                {
                    result = (num1 / num2);
                    
                }
                numbers.splice(j-1,3,result);
                    
                    j = 0;

            }
            }
        

        let firstNum = Number(numbers[0]);

    for(let i = 1; i < numbers.length; i++)
    {
        
        if(numbers[i] == "+")
        {
            firstNum += Number(numbers[i + 1]);
        }
        else if(numbers[i] == "-")
        {
            firstNum -= Number(numbers[i + 1]);
        }
         
    }
    
        Calc.textContent = firstNum;
    }
    else
    {
        Calc.textContent = "Error";
    }

    
   
}



Plus.onclick = function()
{ 
    Calc.textContent += " + ";
}

Minus.onclick = function()
{
    Calc.textContent += " - ";
}

Divide.onclick = function()
{
    Calc.textContent += " / ";
}

multiply.onclick = function()
{
    Calc.textContent += " * ";
}




One.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += "1";

}

Two.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }    
    Calc.textContent += 2;
}

Three.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 3;
}

Four.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 4;
}

Five.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 5;
}

Six.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 6;
}

Seven.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 7;
}

Eight.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 8;
}

Nine.onclick = function()
{
   if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 9;
}
Zero.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 0;
}

clear.onclick = function()
{
    Calc.textContent = 0;
   
}
