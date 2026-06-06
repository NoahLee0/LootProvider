// simpleQuest.js
// Random Quest Generator – Terminal Arena (No Functions + User Input)

const prompt = require("prompt-sync")();

// Arrays

const enemies = [
    "Ancient Dragon",
    "Shadow Goblin",
    "Cursed Knight",
    "Forest Troll",
    "Necromancer"
];

const weapons = [
    "Silver Sword",
    "Flaming Axe",
    "Arcane Staff",
    "Poison Dagger",
    "Thunder Hammer"
];

const rewards = [
    "500 Gold Coins",
    "Legendary Armor",
    "Bag of Rare Gems",
    "Mystic Amulet",
    "Potion of Immortality"
];

// Ask user how many quests to generate

let questTotal = parseInt(prompt("How many quests would you like to generate? "));

// Basic validation

while (isNaN(questTotal) || questTotal <= 0)

{
    questTotal = parseInt(prompt("Please enter a valid positive number: "));
}

// Generate quests

for (let i = 1; i <= questTotal; i++)

{
    const enemyIndex = Math.floor(Math.random() * enemies.length);
    const weaponIndex = Math.floor(Math.random() * weapons.length);
    const rewardIndex = Math.floor(Math.random() * rewards.length);
    const enemy = enemies[enemyIndex];
    const weapon = weapons[weaponIndex];
    const reward = rewards[rewardIndex];

    // Optional Elite Quest rule

    if (i % 3 === 0)
    {
        console.log("Quest #" + i + " – Elite Quest");
    }
    else
    {
        console.log("Quest #" + i);
    }

    console.log("Defeat the " + enemy + " using a " + weapon + ".");
    console.log("Reward: " + reward);
    console.log("");
}