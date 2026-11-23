// 3)შექმენი ფუნქცია სახელად calculateOrder, რომელსაც გადაეცემა სამი პარამეტრი:
// - productName — პროდუქტის სახელი;
// - price — პროდუქტის ფასი;
// - quantity — პროდუქტის რაოდენობა.
// ფუნქციამ უნდა შეასრულოს შემდეგი მოქმედებები:
// 1. თუ პროდუქტის ფასი ან რაოდენობა 0-ზე ნაკლებია, დააბრუნოს ტექსტი "Invalid order!".
// 2. გამოთვალოს შეკვეთის სრული ღირებულება (ფასი × რაოდენობა).
// 3. თუ სრული ღირებულება 500 ლარზე მეტია, მომხმარებელს მისცეს 50 ლარის ფასდაკლება.
// 4. თუ სრული ღირებულება 200-დან 500 ლარამდეა (500-ის ჩათვლით), მომხმარებელს მისცეს 20 ლარის ფასდაკლება.
// 5. სხვა შემთხვევებში ფასდაკლება არ უნდა იყოს.
// 6. ფუნქციამ return-ით უნდა დააბრუნოს შეკვეთის ინფორმაცია შემდეგი ფორმით:
// მაგალითი 1
// calculateOrder("Laptop", 300, 2)


// Expected output:
// Product: Laptop
// Total price: 600 GEL
// Discount: 50 GEL
// Final price: 550 GEL


function calculateOrder(productName, price, quantity){
    if (price === 0 || quantity === 0){
        return "Invalid order!"
    }
    let discount
    let fullPrice = price * quantity
    if (fullPrice > 500){
        discount = 50
    }else if(fullPrice >= 200 && fullPrice <= 500){
        discount = 20
    }

    let finalPrice = fullPrice - discount

    return `
    Expected output:
    Product: ${productName}
    Total price: ${fullPrice}
    Discount: ${discount}
    Final price: ${finalPrice}


    `
}

console.log(calculateOrder("Chess board", 20, 3))