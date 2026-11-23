// // 1)შექმენი ფუნქცია checkStudent, რომელსაც გადაეცემა სამი პარამეტრი:
// // - name — სტუდენტის სახელი.
// // - score — გამოცდაზე მიღებული ქულა.
// // - attendance — დასწრების პროცენტი.
// // პირობები:
// // 1. თუ ქულა 0-ზე ნაკლებია ან 100-ზე მეტია, დააბრუნოს "Invalid score!".
// // 2. თუ დასწრება 70%-ზე ნაკლებია, სტუდენტმა გამოცდა ვერ ჩააბარა.
// // 3. თუ ქულა 90 ან მეტია და დასწრება 90 ან მეტია, შეფასება არის "Excellent".
// // 4. თუ ქულა 70 ან მეტია, შეფასება არის "Passed".
// // 5. სხვა შემთხვევაში შეფასება არის "Failed".

// function checkStudent(name, score, attendance) {
//     if (score < 0 || score > 100) {
//         return "Invalid score!"
//     } else if (attendance < 70) {
//         return "Student couldn't pass the exam."
//     } else if (score >= 90 && attendance >= 90) {
//         return 'Excellent.'
//     } else if (score >= 70) {
//         return 'Passed.'
//     } else {
//         return 'Failed'
//     }

// }

// console.log(checkStudent('Nika', 90, 90))













// // 2)შექმენი ფუნქცია buyTicket, რომელსაც გადაეცემა:
// // - age — მომხმარებლის ასაკი.
// // - movieType — ფილმის ტიპი ("regular" ან "premium").
// // - isStudent — არის თუ არა მომხმარებელი სტუდენტი (true ან false).
// // ბილეთის ფასები:
// // - Regular — 15 ლარი.
// // - Premium — 25 ლარი.
// // პირობები:
// // 1. თუ ასაკი 0-ზე ნაკლებია, დააბრუნოს "Invalid age!".
// // 2. თუ ასაკი 12-ზე ნაკლებია, მომხმარებელი ვერ იყიდის ბილეთს.
// // 3. თუ მომხმარებელი სტუდენტია და ფილმის ტიპია "regular", მიიღოს 5 ლარის ფასდაკლება.
// // 4. თუ მომხმარებელი 60 წლის ან მეტისაა, მიიღოს 20%-იანი ფასდაკლება.
// // 5. სხვა შემთხვევებში ფასდაკლება არ აქვს.


// function buyTicket (age, movieType, isStudent) {
//     if (age < 0) {
//         return 'Invalid age!'
//     } else if (age < 12) {
//         return "You can't buy the ticket"
//     }
//     let price

//     if (movieType === 'regular') {
//         price = 15
//     } else if (movieType === 'premium') {
//         price = 25
//     } else {
//         return 'Invalid movie type!'
//     }

//     if (isStudent && movieType === 'regular') {
//         price -= 5
//     } 

//     if (age >= 60) {
//         price *= 0.8
//     } 

//     return price
// }

// console.log(buyTicket(20, 'premium', true))

















// // 3)შექმენი ფუნქცია calculateDiscount, რომელსაც გადაეცემა:
// // - productName — პროდუქტის სახელი.
// // - price — პროდუქტის ფასი.
// // - quantity — პროდუქტის რაოდენობა.
// // - isMember — არის თუ არა მომხმარებელი მაღაზიის წევრი.
// // პირობები:
// // 1. თუ ფასი ან რაოდენობა 0-ზე ნაკლებია, დააბრუნოს "Invalid order!".
// // 2. გამოთვალე სრული ღირებულება.
// // 3. თუ სრული ღირებულება 500 ლარზე მეტია და მომხმარებელი წევრია, მიიღოს 20%-იანი ფასდაკლება.
// // 4. თუ სრული ღირებულება 500 ლარზე მეტია, მაგრამ მომხმარებელი წევრი არ არის, მიიღოს 10%-იანი ფასდაკლება.
// // 5. თუ მომხმარებელი წევრია და სრული ღირებულება 200 ლარზე მეტია, მიიღოს 5%-იანი ფასდაკლება.
// // 6. სხვა შემთხვევაში ფასდაკლება არ აქვს.
// // დამატებითი მოთხოვნა:

// // გამოიყენე ternary operator იმის შესამოწმებლად, არის თუ არა მომხმარებელი წევრი და შედეგი შეინახე ცვლადში.

// // ფუნქციამ უნდა დააბრუნოს პროდუქტის სახელი, საწყისი ფასი, ფასდაკლება და საბოლოო ფასი.

// function calculateDiscount(productName, price, quantity, isMember) {
//     if (price < 0 || quantity < 0) {
//         return "Invalid order!"
//     }

//     let fullPrice = price * quantity
//     let discount = 0

//     let membership = isMember ? 'Member' : 'Non-member'

//     if (fullPrice > 500 && isMember) {
//         discount = fullPrice * 0.2
//     } else if (fullPrice > 500 && !isMember) {
//         discount = fullPrice * 0.1
//     } else if (fullPrice > 200 && isMember) {
//         discount = fullPrice * 0.05
//     } 

//     let finalPrice = fullPrice - discount

//     return `
//     productName: ${productName}
//     originalPrice: ${fullPrice}
//     membership: ${membership}
//     discount: ${discount}
//     finalPrice: ${finalPrice}
//     `
// }

// console.log(calculateDiscount('Guitar', 700, 2, true))




















// // 4)4. სპორტული კლუბის რეგისტრაცია
// // შექმენი ფუნქცია registerPlayer, რომელსაც გადაეცემა:
// // - name — მოთამაშის სახელი.
// // - age — მოთამაშის ასაკი.
// // - experience — გამოცდილების წლები.
// // - hasMedicalCertificate — აქვს თუ არა სამედიცინო ცნობა.
// // პირობები:
// // 1. თუ ასაკი 0-ზე ნაკლებია ან გამოცდილება 0-ზე ნაკლებია, დააბრუნოს "Invalid information!".
// // 2. თუ მოთამაშე 18 წლის ან მეტისაა და აქვს სამედიცინო ცნობა, შეუძლია რეგისტრაცია.
// // 3. თუ მოთამაშე 18 წლამდეა და აქვს მინიმუმ 2 წლის გამოცდილება და სამედიცინო ცნობა, ასევე შეუძლია რეგისტრაცია.
// // 4. თუ გამოცდილება 5 წელზე მეტია, მოთამაშე მიიღებს "Professional" სტატუსს.
// // 5. სხვა შემთხვევაში, თუ რეგისტრაცია წარმატებულია, სტატუსი იქნება "Beginner".
// // 6. თუ რეგისტრაციის პირობებს ვერ აკმაყოფილებს, დააბრუნოს "Registration denied!".
// // დამატებითი მოთხოვნა:

// // გამოიყენე ternary operator, რათა განსაზღვრო მოთამაშის სტატუსი.


// function registerPlayer(name, age, experience, hasMedicalCertificate) {
//     if (age < 0 || experience < 0) {
//         return 'Invalid information!'
//     }

//     let canRegister

//     if (age >= 18 && hasMedicalCertificate) {
//         canRegister = true
//     } else if (age < 18 && experience >= 2 && hasMedicalCertificate) {
//         canRegister = true
//     } 

//     let status = experience > 5 ? 'Professional' : 'Beginner'

//     return `
//     Player: ${name}
//     Registration: Successful
//     Status: ${status}
//     `
// }


// console.log(registerPlayer("Goga", 21, 7, true))















// // 5)შექმენი ფუნქცია bankTransaction, რომელსაც გადაეცემა:
// // - owner — ანგარიშის მფლობელი.
// // - balance — ანგარიშზე არსებული თანხა.
// // - amount — თანხა, რომლის გამოტანაც სურს მომხმარებელს.
// // - isBlocked — დაბლოკილია თუ არა ანგარიში.
// // პირობები:
// // 1. თუ თანხა 0-ზე ნაკლებია ან ბალანსი 0-ზე ნაკლებია, დააბრუნოს "Invalid amount!".
// // 2. თუ ანგარიში დაბლოკილია, დააბრუნოს "Account is blocked!".
// // 3. თუ გამოსატანი თანხა 0-ის ტოლია, დააბრუნოს "Enter a valid amount!".
// // 4. თუ გამოსატანი თანხა ბალანსზე მეტია, დააბრუნოს "Not enough balance!".
// // 5. თუ თანხა 1000 ლარზე მეტია, საკომისიო იქნება 20 ლარი.
// // 6. სხვა შემთხვევაში საკომისიო იქნება 5 ლარი.
// // 7. თუ ბალანსი საკომისიოსა და გამოსატანი თანხის ჯამზე ნაკლებია, დააბრუნოს "Insufficient balance for commission!".
// // 8. წარმატებული ტრანზაქციის შემთხვევაში გამოაკლოს ბალანსს გამოსატანი თანხა და საკომისიო.

// function bankTransaction(owner, balance, amount, isBlocked) {
//     if (amount < 0 || balance < 0) {
//         return 'Invalid amount!'
//     } else if (isBlocked) {
//         return 'Account is blocked!'
//     } else if (amount === 0) {
//         return 'Enter a valid amount!'
//     } else if (amount > balance) {
//         return 'Not enough balance!'
//     }


//     let commission

//     if (amount > 1000) {
//         commission = 20
//     } else {
//         commission = 5
//     }


//     if (balance < amount + commission) {
//         return 'Insufficient balance for comission'
//     }

//     balance -= amount + commission

//     return `
//     Account owner: ${owner}
//     Transaction: Successful!
//     Withdrawn: ${amount} GEL
//     Comission: ${commission} GEL
//     Remaining Balance: ${balance} GEL
//     `
// }

// console.log(bankTransaction("Gabrieli", 5000, 1200, false))















// // 6) შექმენი ფუნქცია bookFlight, რომელსაც გადაეცემა 5 პარამეტრი:
// // - passengerName — მგზავრის სახელი.
// // - age — მგზავრის ასაკი.
// // - ticketPrice — ბილეთის საწყისი ფასი.
// // - isStudent — არის თუ არა მგზავრი სტუდენტი (true / false).
// // - hasLuggage — აქვს თუ არა დამატებითი ბარგი (true / false).
// // პირობები:
// // 1. თუ ასაკი 0-ზე ნაკლებია, ბილეთის ფასი 0-ზე ნაკლებია ან ასაკი 120-ზე მეტია, დააბრუნე "Invalid passenger information!".
// // 2. თუ მგზავრი 5 წლამდეა, ბილეთის ფასი 50%-ით შემცირდეს.
// // 3. თუ მგზავრი სტუდენტია და მისი ასაკი 18-დან 25 წლამდეა (ორივეს ჩათვლით), მიიღოს 20%-იანი ფასდაკლება.
// // 4. თუ მგზავრი 60 წლის ან მეტისაა, მიიღოს 15%-იანი ფასდაკლება.
// // 5. თუ მგზავრი არცერთ ზემოთ ჩამოთვლილ პირობას არ აკმაყოფილებს, ფასდაკლება არ აქვს.
// // 6. თუ მგზავრს დამატებითი ბარგი აქვს, დაემატოს 40 ლარი.
// // 7. თუ ბილეთის საწყისი ფასი 300 ლარზე მეტია და მგზავრი სტუდენტი არ არის, დამატებით დაემატოს 10 ლარის მომსახურების საფასური.

// // დამატებითი მოთხოვნები:
// // - ფასდაკლების განსაზღვრისას გამოიყენე if / else if / else.
// // - გამოიყენე && და || ლოგიკური ოპერატორები.
// // - გამოიყენე ternary operator იმის შესამოწმებლად, აქვს თუ არა მგზავრს დამატებითი ბარგი.
// // - გამოთვალე საბოლოო გადასახდელი თანხა.
// // - ფუნქციამ return-ით უნდა დააბრუნოს შემდეგი ინფორმაცია:
// //   - მგზავრის სახელი;
// //   - ბილეთის საწყისი ფასი;
// //   - ფასდაკლება;
// //   - ბარგის საფასური;
// //   - მომსახურების საფასური;
// //   - საბოლოო გადასახდელი თანხა.


// function bookFlight(passengerName, age, ticketPrice, isStudent, hasLuggage) {
//     if (age < 0 || ticketPrice < 0 || age > 120) {
//         return 'Invalid passenger information!'
//     } 
//     let discount = 0

//     if (age < 5) {
//         discount = ticketPrice * 0.5
//     } else if (isStudent && (age >= 18 && age <= 25)) {
//         discount = ticketPrice * 0.2
//     } else if (age >= 60) {
//         discount = ticketPrice * 0.15
//     }

//     let luggageFee = hasLuggage ? 40 : 0

//     let serviceFee = (ticketPrice > 300 && !isStudent) ? 10 : 0

//     let finalPrice = ticketPrice - discount + luggageFee + serviceFee

//     return `
//     Passenger: ${passengerName}
//     Original Ticket Price: ${ticketPrice} GEL
//     Discount: ${discount} GEL
//     Luggage Fee: ${luggageFee} GEL
//     Service Fee: ${serviceFee} GEL
//     Final Price: ${finalPrice} GEL
//     `
// }


// console.log(bookFlight('Nika', 22, 600, true, true))




