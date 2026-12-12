// 1)let numbers = [12, 45, 8, 90, 23, 67, 34];


// 1. შექმენი Function Expression addNumber, რომელიც მიიღებს რიცხვს და დაამატებს მას მასივის ბოლოში.
// 2. შექმენი Arrow Function removeNumber, რომელიც წაშლის მასივის ბოლო ელემენტს.
// 3. შექმენი Shortened Arrow Function, რომელიც შეამოწმებს, არის თუ არა რიცხვი 50-ზე მეტი.
// 4. unshift()-ით დაამატე მასივის დასაწყისში რიცხვი 100.
// 5. shift()-ით წაშალე პირველი ელემენტი.
// 6. slice()-ით შექმენი ახალი მასივი, რომელშიც მხოლოდ პირველი ოთხი ელემენტი იქნება.
// 7. splice()-ით წაშალე მასივიდან მესამე და მეოთხე ელემენტები.
// 8. შექმენი ფუნქცია, რომელიც მიიღებს რიცხვს და if/else if/else-ით დაადგენს:
//    - 80-ზე მეტი — "High"
//    - 40-ზე მეტი — "Medium"
//    - სხვა შემთხვევაში — "Low".
// 9. Ternary Operator-ით შეამოწმე, არის თუ არა რიცხვი ლუწი.




// 1)

let numbers = [12, 45, 8, 90, 23, 67, 34]

const addNumber = function(number){
    numbers.push(number)
    return numbers
}

console.log(addNumber(100))


// 2)

const removeNumber = () => {
    numbers.pop()
    return numbers
}

console.log(removeNumber())


// 3)

const shorthand = number2 => number2 > 50 ? "More than 50" : "Irrelevant number"

console.log(shorthand(51))


// 4) 

numbers.unshift(100)


// 5)

numbers.shift()

// 6)

let newArray = numbers.slice(0, 4)

// 7)

numbers.splice(4, 2)


// 8)

function checkTheNumber(number3){
    if(number3 > 80){
        return "High"
    } else if(numbers > 40){
        return "Medium"
    } else{
        return "Low"
    }
}

console.log(checkTheNumber(100))


// 9)

let number4 = 20

console.log(number4 % 2 === 0 ? "The number is even." : "The number is odd.")
















// 2)let movies = [
//   "Avatar",
//   "Titanic",
//   "Joker",
//   "Inception",
//   "Interstellar"
// ];


// 1. Function Expression-ით შექმენი ფუნქცია, რომელიც ახალ ფილმს დაამატებს მასივში.
// 2. Arrow Function-ით წაშალე ბოლო ფილმი.
// 3. unshift()-ით დაამატე ახალი ფილმი დასაწყისში.
// 4. shift()-ით წაშალე პირველი ფილმი.
// 5. slice()-ით მიიღე მხოლოდ მეორე, მესამე და მეოთხე ფილმები.
// 6. splice()-ით წაშალე "Joker" და მის ადგილას დაამატე "Batman".
// 7. includes()-ით შეამოწმე, არის თუ არა "Avatar" მასივში.
// 8. indexOf()-ით იპოვე "Inception"-ის ინდექსი.
// 9. შექმენი ფუნქცია, რომელიც მიიღებს ფილმის სახელს და შეამოწმებს:
//    - თუ ფილმის სახელი 8 სიმბოლოზე გრძელია — "Long name"
//    - თუ 5-ზე გრძელია — "Medium name"
//    - სხვა შემთხვევაში — "Short name".
// 10. join()-ით ყველა ფილმი გააერთიანე ერთ სტრინგში.


// 1)

let movies = [
  "Avatar",
  "Titanic",
  "Joker",
  "Inception",
  "Interstellar"
]

const addNewFilm = function(movie){
    movies.push(movie)
    return movies
}

console.log(addNewFilm("The Godfather"))



// 2)

const deleteLastFilm = () => {
    movies.pop()
    return movies
}

console.log(deleteLastFilm())



// 3)

movies.unshift("Star Wars")


// 4)

movies.shift()


// 5)

let newMovies = movies.slice(1, 4) 


// 6)

movies.splice(2, 1, "Batman")


// 7)

movies.includes("Avatar")


// 8)

movies.indexOf("Inception")


// 9)



function lengthOfMovie(newMovie){
    if (newMovie.length > 8){
        return "Long name"
    } else if (newMovie.length > 5){
        return "Medium name"
    } else{
        return "Short name"
    }
}

console.log(lengthOfMovie("The Matrix"))



// 10)

let newString = movies.join(" ")

console.log(newString)























// 3)let prices = [25, 100, 45, 300, 75, 150, 20];


// 1. შექმენი Function Expression, რომელიც მიიღებს ფასს და დაამატებს მას მასივში.
// 2. შექმენი Arrow Function, რომელიც წაშლის პირველ ფასს.
// 3. Shortened Arrow Function-ით შეამოწმე, არის თუ არა ფასი 100-ზე მეტი.
// 4. slice()-ით შექმენი ახალი მასივი პირველი სამი ფასით.
// 5. splice()-ით წაშალე ბოლო სამი ელემენტი.
// 6. concat()-ით გააერთიანე prices და მეორე მასივი:
// let newPrices = [500, 600, 700];


// 1)

let prices = [25, 100, 45, 300, 75, 150, 20]

const addToList = function(cost){
    prices.push(cost)
    return prices
}

console.log(addToList(340))


// 2)

const deleteFirstNumber = () =>{
    prices.shift()
    return prices
}

console.log(deleteFirstNumber())


// 3)

const checkAmount = newPrice => newPrice > 100 ? "More than 100" : "Price ain't more than 100"


console.log(checkAmount())


// 4)

newPriceArray = prices.slice(0, 3)

console.log(newPriceArray)


// 5)

prices.splice(4, 3)

console.log(prices)


// 6)

let newPrices = [500, 600, 700]

let newAddedArrays = prices.concat(newPrices)

console.log(newAddedArrays)




















// 4)შექმენი ფუნქცია, რომელიც მიიღებს ფასს და დაადგენს:
// - 200-ზე მეტი — "Expensive"
// - 100-ზე მეტი — "Normal"
// - სხვა შემთხვევაში — "Cheap".

// Ternary Operator-ით შეამოწმე, არის თუ არა ფასი 50-ზე ნაკლები.
// includes()-ით შეამოწმე, არის თუ არა ფასი 100 მასივში.


// 1)

const isThePriceExpensive = itemPrice => itemPrice > 200 ? "Expensive" : itemPrice > 100 ? "Normal" : "Cheap"

console.log(isThePriceExpensive(101))


// 2)

let itemPrice = 100

console.log(itemPrice > 50 ? "More than 50, nice!" : "Less than 50, sadge...")


// 3)

let newArray2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log(newArray2.includes(100))




















// 5)let scores = [45, 90, 67, 32, 100, 55, 78];


// 1. შექმენი Function Expression, რომელიც ახალ ქულას დაამატებს მასივში.
// 2. Arrow Function-ით წაშალე ბოლო ქულა.
// 3. push()-ით დაამატე სამი ახალი ქულა.
// 4. pop()-ით წაშალე ბოლო ქულა.
// 5. slice()-ით შექმენი ახალი მასივი, რომელშიც ბოლო სამი ქულა იქნება.
// 6. splice()-ით შეცვალე მეორე ქულა რიცხვით 85.
// 7. indexOf()-ით იპოვე 100-ის ინდექსი.
// 8. შექმენი ფუნქცია, რომელიც მიიღებს ქულას და დააბრუნებს:
//    - 90-100 — "A"
//    - 80-89 — "B"
//    - 70-79 — "C"
//    - 50-69 — "D"
//    - 0-49 — "F"
// 9. შექმენი Arrow Function, რომელიც შეამოწმებს, არის თუ არა ქულა 50-ზე მეტი და 100-ზე ნაკლები.
// 10. join()-ით გადააქციე ყველა ქულა ერთ სტრინგად.


// 1)

let scores = [45, 90, 67, 32, 100, 55, 78]

const addNumberToList = function(number5){
    scores.push(number5)
    return scores
}

console.log(addNumberToList(50))


// 2)

const deleteLastNumber = () =>{
    scores.pop()
    return scores
}

console.log(deleteLastNumber())


// 3)

scores.push(100, 200, 300)

console.log(scores)


// 4)

scores.pop()

console.log(scores)


// 5)

let smallerArray = scores.slice(6)

console.log(smallerArray)


// 6)

smallerArray.splice(1, 1, 85)

console.log(smallerArray)


// 7)

console.log(scores.indexOf(100))


// 8)

const gradeGrades = grade => {
    switch(true){
        case grade >= 90:
            console.log("A")
            break
        case grade >= 80:
            console.log("B")
            break
        case grade >= 70:
            console.log("C")
            break
        case grade >= 50:
            console.log("D")
            break
        default:
            console.log("F")
            break
    }
}

gradeGrades(99)



// 9)

const checkNumber = number6 => number6 > 50 && number6 < 100 ? `${number6} is more than 50 and less than 100.` : "Invalid number"

console.log(checkNumber(99))


// 10)

let newString2 = scores.join("")

console.log(newString2)













// 6)let playlist = [
//   "Believer",
//   "Thunder",
//   "Numb",
//   "Faded",
//   "Demons",
//   "Perfect"
// ];


// 1. Function Expression-ით შექმენი addSong, რომელიც მიიღებს სიმღერის სახელს და დაამატებს მას მასივში.
// 2. Arrow Function-ით შექმენი removeSong, რომელიც წაშლის ბოლო სიმღერას.
// 3. შექმენი Shortened Arrow Function, რომელიც მიიღებს სიმღერის სახელს და შეამოწმებს, შეიცავს თუ არა ის 6-ზე მეტ სიმბოლოს.
// 4. unshift()-ით დაამატე ახალი სიმღერა დასაწყისში.
// 5. shift()-ით წაშალე პირველი სიმღერა.
// 6. splice()-ით წაშალე მესამე სიმღერა და მის ადგილას დაამატე ორი ახალი სიმღერა.
// 7. slice()-ით შექმენი ახალი ფლეილისტი, რომელშიც პირველი ოთხი სიმღერა იქნება.
// 8. concat()-ით გააერთიანე ორი ფლეილისტი.
// 9. includes()-ით შეამოწმე, არის თუ არა "Numb" ფლეილისტში.
// 10. indexOf()-ით იპოვე "Demons"-ის ინდექსი.
// 11. შექმენი ფუნქცია, რომელიც მიიღებს სიმღერის სახელს და შეაფასებს:
//     - თუ სახელი 8 სიმბოლოზე მეტია — "Very long title"
//     - თუ 5 სიმბოლოზე მეტია — "Normal title"
//     - სხვა შემთხვევაში — "Short title".
// 12. შექმენი ფუნქცია, რომელიც მიიღებს ორ სიმღერის სახელს და შეამოწმებს, არის თუ არა ორივე ფლეილისტში (&&).
// 13. შექმენი ფუნქცია, რომელიც შეამოწმებს, არის თუ არა ფლეილისტში რომელიმე ორი კონკრეტული სიმღერა (||).
// 14. Ternary Operator-ით განსაზღვრე, ცარიელია თუ არა ფლეილისტი.
// 15. join()-ით დაბეჭდე ყველა სიმღერა ერთი სტრინგის სახით.


// 1)

let playlist = [
  "Believer",
  "Thunder",
  "Numb",
  "Faded",
  "Demons",
  "Perfect"
]


const addSong = function(song){
    playlist.push(song)
    return playlist
}

console.log(addSong("Bohemian Rhapsody"))


// 2)

const removeSong = () => {
    playlist.pop()
    return playlist
}

console.log(removeSong())


// 3)

const songLength = song2 => song2.length > 6 ? `The song ${song2} has a long name.` : `The song ${song2} does not have a long name.` 

console.log(songLength("მრავალჟამიერ"))


// 4)

playlist.unshift("სულიკო")

console.log(playlist)


// 5)

playlist.shift()

console.log(playlist)


// 6)

playlist.splice(2, 1, "ჩაკრულო", "თბილისო")

console.log(playlist)


// 7)

let newPlaylist = playlist.slice(0, 4)

console.log(newPlaylist)


// 8)

let theThirdPlaylist = playlist.concat(newPlaylist)

console.log(theThirdPlaylist)


// 9)

console.log(theThirdPlaylist.includes("Numb"))


// 10)

console.log(theThirdPlaylist.indexOf("Demons"))


// 11)

const countSymbols = songName => songName.length > 8 ? "Very long title" : songName.length > 5 ? "Normal title" : "Short title"

console.log(countSymbols("თბილისო"))


// 12)

const checking = (song1, song3) => {
    return playlist.includes(song1) && playlist.includes(song3)
}

console.log(checking("თბილისო, მრავალჟამიერ"))


// 13)

const checking2 = (song4, song5) => {
    return playlist.includes(song4) || playlist.includes(song5)
}

console.log(checking("თბილისო, მრავალჟამიერ"))


// 14)

console.log(playlist = [] ? "The playlist is empty" : "The playlist is full")


// 15)

let allSongsCombined = theThirdPlaylist.join(" ")

console.log(allSongsCombined)














// 7)let destinations = [
//   "Paris",
//   "Tokyo",
//   "London",
//   "Rome",
//   "Dubai",
//   "Barcelona"
// ];

// let newDestinations = [
//   "Berlin",
//   "Madrid",
//   "New York"
// ];


// დავალებები:
// 1. Function Expression-ით შექმენი addDestination, რომელიც მიიღებს ქალაქის სახელს და დაამატებს მას პირველ მასივში.
// 2. Arrow Function-ით შექმენი removeDestination, რომელიც წაშლის ბოლო ქალაქს.
// 3. Shortened Arrow Function-ით შეამოწმე, არის თუ არა ქალაქის სახელი 6 სიმბოლოზე გრძელი.
// 4. unshift()-ით დაამატე "Tbilisi" მასივის დასაწყისში.
// 5. shift()-ით წაშალე პირველი ქალაქი.
// 6. concat()-ით გააერთიანე ორივე მასივი.
// 7. slice()-ით შექმენი ახალი მასივი, რომელშიც მხოლოდ პირველი ოთხი ქალაქი იქნება.
// 8. splice()-ით წაშალე "London" და მის ნაცვლად დაამატე "Amsterdam".
// 9. includes()-ით შეამოწმე, არის თუ არა "Paris" მასივში.
// 10. indexOf()-ით იპოვე "Dubai"-ს ინდექსი.
// 11. შექმენი ფუნქცია, რომელიც ქალაქის სახელის სიგრძის მიხედვით დააბრუნებს:
//     - 8 ან მეტი სიმბოლო — "Long destination"
//     - 5 ან მეტი — "Medium destination"
//     - სხვა შემთხვევაში — "Short destination".
// 12. Ternary Operator-ით შეამოწმე, შეიცავს თუ არა მასივი 5-ზე მეტ ქალაქს.



// 1)

let destinations = [
  "Paris",
  "Tokyo",
  "London",
  "Rome",
  "Dubai",
  "Barcelona"
];

let newDestinations = [
  "Berlin",
  "Madrid",
  "New York"
];


const addDestination = function(city){
    destinations.push(city)
    return destinations
}

console.log(addDestination("Tbilisi"))


// 2)

const removeDestination = () => {
    destinations.pop()
    return destinations
}

console.log(removeDestination())


// 3)

const countLetters = city2 => city2.length > 6 ? `The length of the city name ${city2} is more than 6.` : `The length of the city name ${city2} is not longer than 6.`

console.log(countLetters("Manchester"))


// 4)

destinations.unshift("Tbilisi")

console.log(destinations)


// 5)

destinations.shift()

console.log(destinations)


// 6)

let theThirdArray = destinations.concat(newDestinations)

console.log(theThirdArray)


// 7)

let theNewestArray = theThirdArray.slice(0, 4)

console.log(theNewestArray)


// 8)

theNewestArray.splice(2, 1, "Amsterdam")

console.log(theNewestArray)


// 9)

console.log(theNewestArray.includes("Paris"))


// 10)

console.log(theThirdArray.indexOf("Dubai"))


// 11)

const countTheLetters = city3 => city3.length > 8 ? "Long destination" : city3.length > 5 ? "Medium destination" : "Short destination"

console.log(countTheLetters("Rome"))


// 12)

console.log(theThirdArray.length > 5 ? `The ${theThirdArray} array has more than 5 cities in its list.`: `The ${theThirdArray} array does not have more than 5 cities in its list.`)





















// 8)let team = [
//   "Nika",
//   "Gio",
//   "Luka",
//   "Saba",
//   "Data",
//   "Ana"
// ];

// let reserveTeam = [
//   "Mariam",
//   "Tornike",
//   "Guga"
// ];


// დავალებები:
// 1. შექმენი Function Expression addPlayer, რომელიც მოთამაშეს დაამატებს ძირითად გუნდში.
// 2. შექმენი Arrow Function removePlayer, რომელიც ბოლო მოთამაშეს წაშლის.
// 3. unshift()-ით დაამატე ახალი მოთამაშე გუნდის დასაწყისში.
// 4. shift()-ით წაშალე პირველი მოთამაშე.
// 5. concat()-ით გააერთიანე ძირითადი და სათადარიგო გუნდები.
// 6. slice()-ით გამოყავი პირველი სამი მოთამაშე.
// 7. splice()-ით შეცვალე მეოთხე მოთამაშე ახალი მოთამაშით.
// 8. indexOf()-ით იპოვე "Luka"-ს პოზიცია.
// 9. შექმენი ფუნქცია, რომელიც მიიღებს მოთამაშის სახელს და შეამოწმებს:
//    - თუ სახელი 5 სიმბოლოზე გრძელია — "Long name"
//    - თუ 3 სიმბოლოზე გრძელია — "Normal name"
//    - სხვა შემთხვევაში — "Short name".
// 10. შექმენი ფუნქცია, რომელიც მიიღებს ორ მოთამაშის სახელს და &&-ის გამოყენებით შეამოწმებს, არიან თუ არა ორივე გუნდში.
// 11. includes()-ით შეამოწმე, არის თუ არა "Ana" გუნდში.
// 12. Ternary Operator-ით განსაზღვრე, არის თუ არა გუნდი ცარიელი.


// 1)

let team = [
  "Nika",
  "Gio",
  "Luka",
  "Saba",
  "Data",
  "Ana"
];

let reserveTeam = [
  "Mariam",
  "Tornike",
  "Guga"
];


const addPlayer = function(player1){
    team.push(player1)
    return team
}

console.log(addPlayer("Goga"))


// 2)

const removePlayer = () =>{
    team.pop()
    return team
}

console.log(removePlayer())


// 3)

team.unshift("Pogba")

console.log(team)


// 4)

team.shift()

console.log(team)


// 5)

let fullTeam = team.concat(reserveTeam)

console.log(fullTeam)


// 6)

let theFirstThreePlayers = fullTeam.slice(0, 3)

console.log(theFirstThreePlayers)


// 7)

fullTeam.splice(3, 1, "Kvaracxelia")

console.log(fullTeam)


// 8)

console.log(fullTeam.indexOf("Luka"))


// 9)

const checkNameLength = randomPlayer => randomPlayer.length > 5 ? "Long name" : randomPlayer.length > 3 ? "Normal name" : "Short name"

console.log(checkNameLength("Ronaldo"))


// 10)

const checkActualPlayers = (p1, p2) => {
    if(fullTeam.includes(p1) && fullTeam.includes(p2)){
        return `Yes, both ${p1} and ${p2} are in the team.`
    } else{
        return `No, ${p1} and ${p2} are not in the team.`
    }
}

console.log(checkActualPlayers("Messi", "Ronaldo"))


// 11)

console.log(fullTeam.includes("Ana"))


// 12)

console.log(fullTeam == [] ? "The team is empty." : "The team is not empty.")






