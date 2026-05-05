// // Класс Item
// class Item {
//     constructor(name, weight, rarity) {
//         this.name = name;
//         this.weight = weight;
//         this.rarity = rarity;
//     }
//
//     getInfo() {
//         return `Название: ${this.name}, Вес: ${this.weight}, Редкость: ${this.rarity}`;
//     }
//
//     setWeight(newWeight) {
//         this.weight = newWeight;
//     }
// }
//
// // Класс Weapon (наследуется от Item)
// class Weapon extends Item {
//     constructor(name, weight, rarity, damage, durability) {
//         super(name, weight, rarity);
//         this.damage = damage;
//         this.durability = durability;
//     }
//
//     // использование оружия
//     use() {
//         if (this.durability > 0) {
//             this.durability -= 10;
//             if (this.durability < 0) this.durability = 0;
//         } else {
//             console.log("Оружие сломано!");
//         }
//     }
//
//     // починка
//     repair() {
//         this.durability = 100;
//     }
//
//     // переопределим getInfo
//     getInfo() {
//         return `${super.getInfo()}, Урон: ${this.damage}, Прочность: ${this.durability}`;
//     }
// }
//
// // ===== ТЕСТ =====
// const sword = new Item("Steel Sword", 3.5, "rare");
// console.log(sword.getInfo());
//
// sword.setWeight(4.0);
// console.log(sword.getInfo());
//
// const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);
// console.log(bow.getInfo());
//
// bow.use();
// console.log("После использования:", bow.durability);
//
// bow.repair();
// console.log("После ремонта:", bow.durability);

// Item как функция-конструктор
function Item(name, weight, rarity) {
    this.name = name;
    this.weight = weight;
    this.rarity = rarity;
}

Item.prototype.getInfo = function () {
    return `Название: ${this.name}, Вес: ${this.weight}, Редкость: ${this.rarity}`;
};

Item.prototype.setWeight = function (newWeight) {
    this.weight = newWeight;
};

// Weapon как функция-конструктор
function Weapon(name, weight, rarity, damage, durability) {
    Item.call(this, name, weight, rarity); // наследование
    this.damage = damage;
    this.durability = durability;
}

// наследуем прототип
Weapon.prototype = Object.create(Item.prototype);
Weapon.prototype.constructor = Weapon;

Weapon.prototype.use = function () {
    if (this.durability > 0) {
        this.durability -= 10;
        if (this.durability < 0) this.durability = 0;
    } else {
        console.log("Оружие сломано!");
    }
};

Weapon.prototype.repair = function () {
    this.durability = 100;
};

Weapon.prototype.getInfo = function () {
    return `${Item.prototype.getInfo.call(this)}, Урон: ${this.damage}, Прочность: ${this.durability}`;
};

// ===== ТЕСТ =====
const axe = new Weapon("Battle Axe", 5.0, "rare", 25, 80);
console.log(axe.getInfo());

axe.use();
console.log("После использования:", axe.durability);