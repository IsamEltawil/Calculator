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

let decision = Number(Calc.textContent);


Equals.onclick = function()
{

    let numbers = decision.split(" ");
    let firstNum = Number(numbers[0]);

    if(numbers.at(-1) !== "+" && numbers.at(-1) !== "-" && numbers.at(-1) !== "*" || numbers.at(-1) !== "/")
    {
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
        if(numbers[i] == "*")
        {
            firstNum *= Number(numbers[i + 1]);
        }
        if(numbers[i] == "/")
        {
            firstNum /= Number(numbers[i + 1]);
        }
        
        
    }
    }

    Calc.textContent = firstNum;
   
}



Plus.onclick = function()
{ 
        if(!Number.isNaN(decision) && Calc.textContent.split(""))
    {
        Calc.textContent += " + "
    }
}

Minus.onclick = function()
{
        if(!Number.isNaN(decision) )
    {
        Calc.textContent += " - "
    }
}

Divide.onclick = function()
{
    if(!Number.isNaN(decision) )
    {
        Calc.textContent += " / "
    }
}

multiply.onclick = function()
{
    if(!Number.isNaN(decision) )
    {
        Calc.textContent += " * "
    }
}




One.onclick = function()
{
    if(Calc.textContent == 0)
    {
        Calc.textContent = "";
    }
    Calc.textContent += "1";
    decision = Calc.textContent;
    

}

Two.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }    
    Calc.textContent += 2;
    decision = Calc.textContent;
    
}

Three.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 3;
     decision = Calc.textContent;
    
}

Four.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 4;
    decision = Calc.textContent;
    
}

Five.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 5;
    decision = Calc.textContent;
   
}

Six.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 6;
    decision = Calc.textContent;
    
}

Seven.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 7;
    decision = Calc.textContent;
    
}

Eight.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 8;
    decision = Calc.textContent;
   
}

Nine.onclick = function()
{
   if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 9;
    decision = Calc.textContent;
    
}
Zero.onclick = function()
{
    if(Calc.textContent == "0")
    {
        Calc.textContent = "";
    }
    Calc.textContent += 0;
    decision = Calc.textContent;
   
}

clear.onclick = function()
{
    Calc.textContent = "";
    decision = Number(Calc);
}





