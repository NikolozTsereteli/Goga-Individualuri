// 1)let scores = [45, 78, 92, 56, 88, 34, 100, 67]


// გამოიყენეთ forEach() და შეასრულეთ შემდეგი მოქმედებები:
// 1. დაბეჭდეთ თითოეული მოსწავლის ქულა შემდეგი ფორმატით: "Student score: 45".
// 2. დათვალეთ ყველა ქულის ჯამი.
// 3. დათვალეთ, რამდენი მოსწავლის ქულაა 70-ზე მეტი.
// 4. დაბეჭდეთ ქულების საერთო ჯამი და 70-ზე მეტი ქულის მქონე მოსწავლეების რაოდენობა.


// let scores = [45, 78, 92, 56, 88, 34, 100, 67]

// let sumScore = 0

// let moreThenSeventy = 0

// scores.forEach((item) => {
//     console.log("Student score" + item)

//     sumScore += item

//     item > 70 ? moreThenSeventy ++ : null
// })

// console.log(sumScore, moreThenSeventy)






// 2)let scores = [45, 78, 92, 56, 88, 34, 100, 67, 51]


// გამოიყენეთ map() და შექმენით ახალი სია შემდეგი წესებით:
// 1. თუ ქულა 50-ზე ნაკლებია, დაამატეთ 20 ქულა.
// 2. თუ ქულა 50-დან 80-მდეა, დაამატეთ 10 ქულა.
// 3. თუ ქულა 80-ზე მეტია, გამოაკელით 5 ქულა.
// 4. ახალ სიაში შეინახეთ შეცვლილი ქულები.
// 5. დაბეჭდეთ ძველი და ახალი სიები.  

// let scores = [45, 78, 92, 56, 88, 34, 100, 67, 51]

// let newArray = scores.map((item) => {
//     return item > 50 ? item + 20 : item >= 50 && item < 80 ? item + 10 : item > 80 ? item - 5 : item
// })

// console.log(scores, newArray)












// 3)"Laptop",
//   "Phone",
//   "Headphones",
//   "Keyboard",
//   "Mouse",
//   "Monitor",
//   "Tablet",
//   "Camera",
//   "Smartwatch",
//   "Speaker"
// ]

// 1. forEach()-ის გამოყენებით კონსოლში გამოიტანე ყველა პროდუქტი შემდეგი ფორმატით:
//    Product 1: Laptop
//    Product 2: Phone
//    Product 3: Headphones
// 2. map()-ის გამოყენებით შექმენი ახალი სია, რომელშიც ყველა პროდუქტის სახელი იქნება დიდი ასოებით და თითოეულს ბოლოში დაემატება " - Available".
// 3. filter()-ის გამოყენებით შექმენი ახალი სია, რომელშიც მოხვდება მხოლოდ ის პროდუქტები, რომელთა სახელიც 6 ან მეტ სიმბოლოს შეიცავს.
// 4. მიღებულ გაფილტრულ სიაზე გამოიყენე map() და თითოეულ პროდუქტს წინ დაუმატე "SALE: ".

// let Product = [
//     "Laptop",
//   "Phone",
//   "Headphones",
//   "Keyboard",
//   "Mouse",
//   "Monitor",
//   "Tablet",
//   "Camera",
//   "Smartwatch",
//   "Speaker"
// ]

// Product.forEach((item, index) => {
//     console.log("Product" + (index + 1) + ":" + item)
// })


// let newArray = Product.map((item) => {
//     return item.toUpperCase() + " - Available"
// })


// let newArray2 = Product.filter((item) => {
//     return item.length >= 6
// })


// let newArray3 = newArray2.map((item) => {
//     return "SALE: " + item
// })

















// 4)let numbers = [12, 25, 8, 41, 16, 30, 7]


// გამოიყენე .some() და შეამოწმე:
// - არსებობს თუ არა მასივში ისეთი რიცხვი, რომელიც 35-ზე მეტია.
// - შეინახე მიღებული შედეგი ცვლადში და დაბეჭდე კონსოლში.

// 5)let names = ["Giorgi", "Nika", "Ana", "Luka", "Mari"]


// გამოიყენე .every() და შეამოწმე:
// - ყველა სახელი შედგება თუ არა მინიმუმ 3 სიმბოლოსგან.
// - დაბეჭდე მიღებული Boolean შედეგი.

// 6)let numbers = [14, 27, 35, 42, 18, 50, 63]


// გამოიყენე .findIndex() და:
// - იპოვე პირველი რიცხვის ინდექსი, რომელიც 40-ზე მეტია.
// - დაბეჭდე ნაპოვნი ინდექსი.
// - მიღებული ინდექსის გამოყენებით შეცვალე მასივში შესაბამისი რიცხვი 100-ით.
// - დაბეჭდე განახლებული მასივი.


let numbers = [12, 25, 8, 41, 16, 30, 7]

let newBool = numbers.some((item) => {
    return item > 35
})

console.log(newBool)




let names = ["Giorgi", "Nika", "Ana", "Luka", "Mari"]

let newBool2 = names.every((item) => {
    return item.length < 3
})

console.log(newBool2)



let numbers2 = [14, 27, 35, 42, 18, 50, 63]



let newBool3 = numbers2.findIndex((item) => {
    return item > 40
})

console.log(newBool3)

numbers2[newBool3] = 100

console.log(numbers2)