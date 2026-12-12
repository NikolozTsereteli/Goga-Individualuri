// 1)let numbers = [12, -5, 8, -14, 23, 0, -3, 17, -9, 6];


// for ციკლის გამოყენებით:
// 1. დაბეჭდე ყველა დადებითი რიცხვი.
// 2. დაბეჭდე ყველა უარყოფითი რიცხვი.
// 3. დაითვალე რამდენი დადებითი და რამდენი უარყოფითი რიცხვია მასივში.
// 4. იპოვე დადებითი რიცხვების ჯამი.


// 1)

// let numbers = [12, -5, 8, -14, 23, 0, -3, 17, -9, 6]

// let evenSum = 0

// for (let i of numbers){
//     if(i % 2 === 0){
//        evenSum += i
//     }
// }

// console.log(evenSum)

// // 2)

// for (let i of numbers){
//     if(i % 2 === 1){
//        console.log(i)
//     }
// }


// // 3)

// let amountOfPositive = 0
// let amountoOfNegative = 0

// for (let i of numbers){
//     if(i > 0){
//        amountOfPositive++
//     }else if(i < 0){
//         amountoOfNegative++
//     }
// }

// console.log(amountOfPositive, amountoOfNegative)


// // 4) 

// let fullSumPositive = 0

// for (let i of numbers){
//     if(i >> 0){
//        fullSumPositive += i
//     }
    
// }

// console.log(fullSumPositive)

























// 2)2. ქულების ანალიზი
// მოცემულია მოსწავლეების ქულები:
// let scores = [45, 78, 92, 34, 65, 100, 56, 89, 23, 74];


// for ციკლის გამოყენებით:
// 1. დაბეჭდე ყველა ქულა, რომელიც 70-ზე მეტია.
// 2. დაითვალე რამდენმა მოსწავლემ მიიღო 70 ან მეტი ქულა.
// 3. იპოვე ყველაზე მაღალი ქულა.
// 4. იპოვე ყველაზე დაბალი ქულა.
// 5. გამოთვალე ყველა ქულის საშუალო არითმეტიკული.


// 1)

let scores = [45, 78, 92, 34, 65, 100, 56, 89, 23, 74]


for (let i of scores){
    if(i > 70){
       console.log(i)
    }
    
}

let seventyOrMore = 0

// 2)

for (let i of scores){
    if(i >= 70){
       seventyOrMore++
    }
}


console.log(seventyOrMore)


// 3)

let maximum = scores[0]
for (let i of scores){
    if(maximum > i){
       maximum = i
    }
}

console.log(maximum)



// 4)

let smallest = scores[0]
for (let i of scores){
    if(smallest < i){
       smallest = i
    }
}

console.log(smallest)


// 5)


console.log(seventyOrMore + maximum + smallest)








// 3)მოცემულია რიცხვების მასივი:
// let numbers = [3, 8, 12, 5, 20, 7, 14, 9, 25, 4];


// შექმენი სამი ცარიელი მასივი:
// let evenNumbers = [];
// let oddNumbers = [];
// let doubledNumbers = [];


// for ციკლის გამოყენებით:
// 1. ლუწი რიცხვები დაამატე evenNumbers მასივში.
// 2. კენტი რიცხვები დაამატე oddNumbers მასივში.
// 3. თითოეული რიცხვი გაამრავლე 2-ზე და შედეგი დაამატე doubledNumbers მასივში.
// 4. დაბეჭდე სამივე ახალი მასივი.

// let numbers = [3, 8, 12, 5, 20, 7, 14, 9, 25, 4]
// let evenNumbers = []
// let oddNumbers = []
// let doubledNumbers = []


// // 1)

// for (let i of numbers){
//     if(i % 2 === 0){
//        evenNumbers.push(i)
//     }
// }


// 2) 

// for (let i of scores){
//     if(i % 2 === 1){
//        oddNumbers.push(i)
//     }
// }

// // 3)

// for (let i of scores){
//     doubledNumbers.push(i * 2)
// }


// // 4) 

// console.log(evenNumbers, oddNumbers, doubledNumbers)





























// 4)let firstArray = [12, 25, 8, 40, 15, 30];
// let secondArray = [10, 25, 18, 40, 20, 30];


// for ციკლის გამოყენებით:
// 1. იპოვე ორივე მასივში ერთსა და იმავე ინდექსზე არსებული იდენტური რიცხვები.
// 2. შექმენი ახალი მასივი sameNumbers, რომელშიც შეინახავ იდენტურ რიცხვებს.
// 3. შექმენი ახალი მასივი differentNumbers, რომელშიც შეინახავ იმ რიცხვებს, რომლებიც პირველ მასივშია, მაგრამ მეორე მასივის იმავე ინდექსზე განსხვავებულია.
// 4. დაბეჭდე ორივე ახალი მასივი.


let firstArray = [12, 25, 8, 40, 15, 30]
let secondArray = [10, 25, 18, 40, 20, 30]
let sameNumbers = []
let differentNumbers = []

for (let i = 0; i <= firstArray.length; i++){
    if (firstArray[i] === secondArray[i]){
        sameNumbers.push(firstArray[i])
    }
    else{
        differentNumbers.push(firstArray[i])
    }
}

console.log(sameNumbers, differentNumbers)






















// 5)მოცემულია მასივი:
// let numbers = [5, 12, 18, 7, 25, 30, 9, 40, 15, 22];


// შექმენი ორი ცარიელი მასივი:
// let firstGroup = [];
// let secondGroup = [];


// for ციკლის გამოყენებით:
// 1. პირველი ხუთი ელემენტი დაამატე firstGroup მასივში.
// 2. დარჩენილი ელემენტები დაამატე secondGroup მასივში.
// 3. ორივე მასივში იპოვე რიცხვების ჯამი.
// 4. შეადარე ორივე მასივის ჯამები და დაბეჭდე, რომელ ჯგუფშია რიცხვების ჯამი მეტი.

let numbers = [5, 12, 18, 7, 25, 30, 9, 40, 15, 22];

let firstGroup = []
let secondGroup = []

for(let i of numbers){
    if (numbers.indexOf(i) <= 4){
        firstGroup.push(i)
    }
    else{
        secondGroup.push(i)
    }
}

let sumOfFirstGroup = 0

for (let j of firstGroup){
    sumOfFirstGroup += j
}

let sumOfSecondGroup = 0

for (let k of secondGroup){
    sumOfSecondGroup += k
}

console.log(sumOfFirstGroup.length > sumOfSecondGroup.length ? "The sum of the first group is larger than the second group." : "The length of the second group is larger than the first group.")























// 6)შექმენი პროგრამა, რომელშიც საიდუმლო რიცხვი იქნება 37.

// მოთამაშეს აქვს 5 მცდელობა.
// let secretNumber = 37;
// let attempts = 5;


// პირობები:
// 1. while ციკლის გამოყენებით მოთამაშეს სთხოვე რიცხვის შეყვანა prompt()-ის საშუალებით.
// 2. თუ შეყვანილი რიცხვი საიდუმლო რიცხვზე მეტია, გამოიტანე "Too High!".
// 3. თუ ნაკლებია, გამოიტანე "Too Low!".
// 4. თუ გამოიცნო, გამოიტანე "Correct! You Win!" და შეწყვიტე ციკლი.
// 5. თუ 5 მცდელობა ამოიწურა და ვერ გამოიცნო, გამოიტანე "Game Over!".


let secretNumber = 37
let attempts = 5
let guess

while (attempts < 5){
    guess = Number(prompt("Guess the secret number"))
    if (guess > secretNumber){
        console.log("Too High!")
    }else if (guess < secretNumber){
        console.log("Too low!")
    }else{
        console.log("Correct! You Win!")
        break
    }

}

if (attempts === 5 && guess !== secretNumber){
    console.log("Game Over!")
}






















// 7)let balance = 1500;


// შექმენი ბანკომატის მარტივი სიმულაცია.

// მოთხოვნები:
// 1. while ციკლის გამოყენებით მომხმარებელს მუდმივად შესთავაზე სამი მოქმედება:
//    - 1 — თანხის შეტანა.
//    - 2 — თანხის გამოტანა.
//    - 3 — ანგარიშიდან გასვლა.
// 2. თანხის შეტანისას ბალანსს დაემატოს შეყვანილი თანხა.
// 3. თანხის გამოტანისას შეამოწმე, აქვს თუ არა მომხმარებელს საკმარისი თანხა.
// 4. თუ საკმარისი თანხა არ აქვს, გამოიტანე "Insufficient Balance!".
// 5. ყოველი მოქმედების შემდეგ გამოიტანე მიმდინარე ბალანსი.
// 6. 3-ის არჩევისას ციკლი უნდა შეწყდეს და დაიბეჭდოს "Goodbye!".


let balance = 1500






