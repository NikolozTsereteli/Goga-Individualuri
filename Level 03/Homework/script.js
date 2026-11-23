// // 1)შექმენი პროგრამა, რომელიც მომხმარებლის შესახებ ინფორმაციას შეინახავს ცვლადებში.
// // 1. შექმენი ცვლადები: firstName, lastName, age, city, hobby.
// // 2. მომხმარებლის სახელი შეინახე მთლიანად პატარა ასოებით.
// // 3. გვარი შეინახე მთლიანად დიდი ასოებით.
// // 4. შექმენი ახალი ცვლადი fullName, რომელშიც სახელისა და გვარის გაერთიანებული მნიშვნელობა იქნება.
// // 5. შექმენი message, რომელშიც interpolation-ის გამოყენებით გამოიტან:
// //    My name is Goga Chalauri, I am 21 years old and I live in Tbilisi.
// // 6. გამოიტანე fullName-ის სიმბოლოების რაოდენობა.
// // 7. შეამოწმე, იწყება თუ არა სახელი ასო "g"-ით.
// // 8. გამოიტანე ასაკისა და ქალაქის მონაცემთა ტიპები.


// let firstName = 'Goga';
// let lastName = 'Chalauri';
// let age = 21;
// let city = 'Tbilisi';
// let hobby = 'Chess';

// firstName = firstName.toLowerCase();

// lastName = lastName.toUpperCase();

// let fullName = firstName + " " + lastName;

// let message = `My name is ${fullName}, I am ${age} years old and I live in ${city}.`;

// console.log(message);

// console.log(fullName.length);

// console.log(firstName.startsWith("g"));

// console.log(typeof age);

// console.log(typeof city);






// // 2)მოცემულია:
// // let password = "   Goga12345   "


// // შეასრულე შემდეგი მოქმედებები:
// // 1. მოაშორე პაროლის დასაწყისსა და ბოლოში არსებული ცარიელი ადგილები.
// // 2. შეინახე მიღებული მნიშვნელობა ახალ ცვლადში.
// // 3. შეამოწმე, იწყება თუ არა პაროლი "Goga"-თი.
// // 4. შეამოწმე, შეიცავს თუ არა პაროლი "123"-ს. ???
// // 5. გამოიტანე პაროლის სიგრძე.
// // 6. შექმენი ახალი პაროლი, რომელშიც ყველა "a" ჩანაცვლებული იქნება "@" სიმბოლოთი.
// // 7. ახალი პაროლი გადაიყვანე მთლიანად დიდ ასოებში.
// // 8. გამოიტანე საბოლოო პაროლი და მისი მონაცემთა ტიპი.


// let password = "   Goga12345   ";

// let newPassword = password.trim();

// console.log(newPassword.startsWith("Goga"));

// console.log(newPassword.includes("123"))

// console.log(newPassword.length);

// let newPassword2 = newPassword.replaceAll("a", "@");

// newPassword2 = newPassword2.toUpperCase();

// console.log(newPassword2);

// console.log(typeof newPassword2);









// // 3)მოცემულია:
// // let productName = "gaming keyboard"
// // let price = 150
// // let quantity = 3
// // let customerName = "goga"
// // let deliveryCity = "tbilisi"


// // შეასრულე:
// // 1. გამოიტანე პროდუქტის სახელი დიდი ასოებით.
// // 2. გამოთვალე შეკვეთის სრული ღირებულება.
// // 3. დაამატე მიწოდების საფასური — 15 ლარი.
// // 4. შექმენი orderNumber, რომლის საწყისი მნიშვნელობაა 1000 და შემდეგ გაზარდე 1-ით.
// // 5. შექმენი შეკვეთის აღწერა interpolation-ის გამოყენებით.
// // 6. აღწერაში მომხმარებლის სახელი უნდა იყოს დიდი ასოებით.
// // 7. გამოიტანე პროდუქტის სახელის სიმბოლოების რაოდენობა.
// // 8. შეამოწმე, იწყება თუ არა ქალაქის სახელი "t"-ით.
// // 9. გამოიტანე შეკვეთის ნომრისა და სრული ღირებულების მონაცემთა ტიპები.

// let productName = "gaming keyboard"
// let price = 150
// let quantity = 3
// // let customerName = "goga"
// let deliveryCity = "Tbilisi"

// console.log(productName.toUpperCase());

// let fullPrice = price * quantity;

// let deliveryFee = 15

// fullPrice += 15

// let orderNumber = 1000;

// orderNumber++;

// console.log(`The customer named ${customerName.toUpperCase()} from ${deliveryCity} purchased ${quantity} ${productName}s, costing ${price} dollars each.`);

// console.log(productName.length);

// console.log(deliveryCity.startsWith("T"));

// console.log(typeof quantity);

// console.log(typeof fullPrice)








// 4)მოცემულია:
// let sentence = "javascript is very interesting and javascript is powerful"


// შეასრულე:
// 1. ტექსტში პირველი "javascript" ჩაანაცვლე "python"-ით.
// 2. შემდეგ ყველა "javascript" ჩაანაცვლე "python"-ით.
// 3. მიღებული ტექსტი გადაიყვანე დიდ ასოებში.
// 4. დაითვალე ტექსტის სიგრძე.
// 5. გამოიტანე ტექსტის პირველი 10 სიმბოლო slice()-ის გამოყენებით.
// 6. შეამოწმე, იწყება თუ არა ტექსტი "PYTHON"-ით.
// 7. ტექსტი დაყავი სიტყვებად split()-ის გამოყენებით.
// 8. შექმენი ახალი ტექსტი, რომელშიც "PYTHON" სამჯერ იქნება გამეორებული.\

let sentence = "javascript is very interesting and javascript is powerful";

sentence = sentence.replace("javascript", "python");

sentence = sentence.replaceAll("javascript", "python");

sentence = sentence.toUpperCase();

console.log(sentence.length);

console.log(sentence.slice(0, 10));

console.log(sentence.startsWith("PYTHON"));

console.log(sentence.split(" "));

let newPython = 'PYTHON'.repeat(3);

console.log(newPython);













// 5)let movieName = "interstellar"
// let ticketPrice = 18
// let ticketCount = 4
// let customer = "giorgi"
// let discount = 10


// შეასრულე:
// 1. გამოთვალე ბილეთების სრული ღირებულება.
// 2. გამოთვალე ფასდაკლების შემდეგ დარჩენილი თანხა. ფასდაკლება მოცემულია ლარებში და არა პროცენტებში.
// 3. შექმენი ცვლადი finalPrice.
// 4. შექმენი ticketId, რომლის საწყისი მნიშვნელობაა 500 და გაზარდე 1-ით.
// 5. მომხმარებლის სახელი გადაიყვანე დიდ ასოებში.
// 6. ფილმის სახელი გადაიყვანე დიდ ასოებში.
// 7. შექმენი შეკვეთის სრული აღწერა interpolation-ის გამოყენებით.
// 8. გამოიტანე ფილმის სახელის ბოლო 5 სიმბოლო.
// 9. შეამოწმე, იწყება თუ არა მომხმარებლის სახელი "g"-ით.
// 10. გამოიტანე finalPrice-ისა და ticketId-ის მონაცემთა ტიპები.

let movieName = "interstellar"
let ticketPrice = 18
let ticketCount = 4
let customer = "giorgi"
let discount = 10

console.log(ticketPrice * ticketCount);

console.log((ticketPrice - discount) * ticketCount);

let finalPrice;

let ticketId = 500;

ticketId++;

customer = customer.toUpperCase();

movieName = movieName.toUpperCase();

console.log(`The costumer named ${customer} has bought ${ticketCount} tickets to the movie called ${movieName}. Usually each ticket would cost ${ticketPrice} dollars, but this week we have a special discount of -${discount} dollars`);

console.log(movieName.slice(7));

console.log(customer.startsWith("g"));

console.log(typeof finalPrice);

console.log(typeof ticketId);















// 6)let hotelName = "   grand palace hotel   "
// let customerName = "goga chalauri"
// let roomPrice = 250
// let days = 5
// let roomNumber = 101
// let breakfastPrice = 30
// let hasBreakfast = true


// შეასრულე:
// 1. სასტუმროს სახელს მოაშორე ზედმეტი ცარიელი ადგილები.
// 2. სასტუმროს სახელი გადაიყვანე დიდ ასოებში.
// 3. მომხმარებლის სახელი დაყავი სიტყვებად split()-ის გამოყენებით.
// 4. პირველი სახელიდან აიღე პირველი 2 სიმბოლო.
// 5. გვარი გადაიყვანე დიდ ასოებში.
// 6. გამოთვალე სასტუმროში დარჩენის სრული ღირებულება.
// 7. თუ მომხმარებელს საუზმე სურს (hasBreakfast), დაამატე საუზმის ღირებულება თითოეული დღისთვის.
// 8. შექმენი დაჯავშნის ნომერი, რომლის საწყისი მნიშვნელობაა 100 და გაზარდე 1-ით.
// 9. ოთახის ნომერს დაამატე 1.
// 10. შეამოწმე, იწყება თუ არა სასტუმროს სახელი "GRAND"-ით.
// 11. გამოიტანე მომხმარებლის სახელის სიგრძე.
// 12. შექმენი საბოლოო შეტყობინება interpolation-ის გამოყენებით, რომელშიც იქნება სასტუმროს სახელი, მომხმარებელი, ოთახის ნომერი, დღეების რაოდენობა და საბოლოო გადასახადი.
// 13. გამოიტანე საბოლოო გადასახადისა და hasBreakfast-ის მონაცემთა ტიპები.

let hotelName = "   grand palace hotel   "
let customerName = "goga chalauri"
let roomPrice = 250
let days = 5
let roomNumber = 101
let breakfastPrice = 30
let hasBreakfast = true

hotelName = hotelName.trim();

hotelName = hotelName.toUpperCase();

customerName = customerName.split(" ");

console.log(customerName[0].slice(0, 2));

customerName[1] = customerName[1].toUpperCase();

let fullHotelPrice = (roomPrice) * days;

fullHotelPrice += breakfastPrice * days;

let bookingNumber = 500;

bookingNumber++;

roomPrice++;

console.log(hotelName.startsWith("GRAND"));

console.log(customerName.length);

console.log(`The name of the hotel is ${hotelName}, customer's name is ${customerName}, he is to live in room ${roomNumber} for ${days} days. The full hotel price is ${fullHotelPrice}.`);

console.log(typeof fullHotelPrice);

console.log(typeof hasBreakfast);












