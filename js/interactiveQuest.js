// questInteractive_sync.js
// Interactive Random Quest Generator (Refactored: No break in loops, uses switch)

const prompt = require("prompt-sync")();

const enemies = [];
const weapons = [];
const rewards = [];

let input = "";

// ---- ENEMIES ----
let collectingEnemies = true;

while (collectingEnemies)
{
    input = prompt("Enter an enemy (or type 'done' to finish): ");

    if (input.toLowerCase() === "done")
    {
        if (enemies.length === 0)
        {
            console.log("You must enter at least one enemy.");
        }
        else
        {
            collectingEnemies = false;
        }
    }
    else
    {
        enemies.push(input);
    }
}

// ---- WEAPONS ----
let collectingWeapons = true;

while (collectingWeapons)
{
    input = prompt("Enter a weapon (or type 'done' to finish): ");

    if (input.toLowerCase() === "done")
    {
        if (weapons.length === 0)
        {
            console.log("You must enter at least one weapon.");
        }
        else
        {
            collectingWeapons = false;
        }
    }
    else
    {
        weapons.push(input);
    }
}

// ---- REWARDS ----
let collectingRewards = true;

while (collectingRewards)
{
    input = prompt("Enter a reward (or type 'done' to finish): ");

    if (input.toLowerCase() === "done")
    {
        if (rewards.length === 0)
        {
            console.log("You must enter at least one reward.");
        }
        else
        {
            collectingRewards = false;
        }
    }
    else
    {
        rewards.push(input);
    }
}

console.log("\nQuest Generator Ready.");

let questCount = 1;
let running = true;

// ---- MAIN MENU LOOP ----
while (running)
{
    console.log("\n--- MENU ---");
    console.log("1. Generate quests");
    console.log("2. List items");
    console.log("3. Add more items");
    console.log("4. Exit");

    input = prompt("Choose an option: ");

    switch (input)
    {
        case "1":
        {
            let total = parseInt(prompt("How many quests to generate? "));

            while (isNaN(total) || total <= 0)
            {
                total = parseInt(prompt("Enter a valid positive number: "));
            }

            for (let i = 1; i <= total; i++)
            {
                const enemy = enemies[Math.floor(Math.random() * enemies.length)];
                const weapon = weapons[Math.floor(Math.random() * weapons.length)];
                const reward = rewards[Math.floor(Math.random() * rewards.length)];

                console.log("\nQuest #" + questCount);
                console.log("Defeat the " + enemy + " using a " + weapon + ".");
                console.log("Reward: " + reward);

                questCount++;
            }
            break;
        }

        case "2":
        {
            console.log("\n1. Enemies\n2. Weapons\n3. Rewards\n4. All");
            let choice = prompt("What would you like to view? ");

            switch (choice)
            {
                case "1":
                    console.log("\nEnemies:");
                    for (let i = 0; i < enemies.length; i++)
                    {
                        console.log("- " + enemies[i]);
                    }
                    break;

                case "2":
                    console.log("\nWeapons:");
                    for (let i = 0; i < weapons.length; i++)
                    {
                        console.log("- " + weapons[i]);
                    }
                    break;

                case "3":
                    console.log("\nRewards:");
                    for (let i = 0; i < rewards.length; i++)
                    {
                        console.log("- " + rewards[i]);
                    }
                    break;

                case "4":
                    console.log("\nEnemies:");
                    for (let i = 0; i < enemies.length; i++)
                    {
                        console.log("- " + enemies[i]);
                    }

                    console.log("\nWeapons:");
                    for (let i = 0; i < weapons.length; i++)
                    {
                        console.log("- " + weapons[i]);
                    }

                    console.log("\nRewards:");
                    for (let i = 0; i < rewards.length; i++)
                    {
                        console.log("- " + rewards[i]);
                    }
                    break;

                default:
                    console.log("Invalid choice.");
            }
            break;
        }

        case "3":
        {
            console.log("\n1. Add Enemy\n2. Add Weapon\n3. Add Reward");
            let choice = prompt("Choose what to add: ");

            switch (choice)
            {
                case "1":
                    enemies.push(prompt("Enter new enemy: "));
                    break;

                case "2":
                    weapons.push(prompt("Enter new weapon: "));
                    break;

                case "3":
                    rewards.push(prompt("Enter new reward: "));
                    break;

                default:
                    console.log("Invalid choice.");
            }
            break;
        }

        case "4":
            console.log("Farewell, adventurer.");
            running = false;
            break;

        default:
            console.log("Invalid menu option.");
    }
}