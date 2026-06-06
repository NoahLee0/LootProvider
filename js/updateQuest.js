const loot = [];
let total = 0;

//Get Items
function submitLoot() 
{
    let inputName = document.getElementById('name').value;
    let inputValue = Number(document.getElementById('value').value);

    //ensures inputs are valid (not nothing or for value, not 0 or negative)
    if (inputName === "") 
    {
        document.getElementById("valid").innerHTML = "Enter a name.";
        return;
    } else 
    {
        document.getElementById("valid").innerHTML = "";
    }

    if (inputValue < 1) 
    {
        document.getElementById("valid").innerHTML = "Enter a positive number."
        return;
    } else 
    {
        document.getElementById("valid").innerHTML = "";
    }
   
    loot.push({ name: inputName, value: inputValue });

    //initializes string to put everything in for the html line
    let output = "";

    //print array and add up total value
    for (let i = 0; i < loot.length; i ++)
    {
        output += `[${i + 1}] ${loot[i].name} - ${loot[i].value}<br>`
        total += loot[i].value;
    }

    document.getElementById("output").innerHTML = output;
    document.getElementById("total").innerHTML = `Total value: ${total}`;
}

document.getElementById("button").addEventListener("click", submitLoot);

//I observed before the validations, to ensure that they were passing correcty.
//The state changed when the button was pressed, I believed, as the javascript started running
//The screen updated when the document.getElementById line was called, which makes sense, as it adds inner lines in the html