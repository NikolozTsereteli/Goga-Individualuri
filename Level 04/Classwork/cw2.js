// 2)let age = 16
// let isStudent = true
// let hasDiscountCard = false


// switch(true)-ის გამოყენებით განსაზღვრე, რა ფასს გადაიხდის მომხმარებელი.

// პირობები:
// 1. თუ მომხმარებელი 6 წელზე პატარაა — ბილეთი უფასოა ("Free ticket").
// 2. თუ მომხმარებელი 6-დან 17 წლამდეა — ბილეთი ღირს 5 ლარი ("Ticket price: 5 GEL").
// 3. თუ მომხმარებელი სტუდენტია ან ფასდაკლების ბარათი აქვს — ბილეთი ღირს 8 ლარი ("Ticket price: 8 GEL").
// 4. ყველა სხვა შემთხვევაში — ბილეთი ღირს 12 ლარი ("Ticket price: 12 GEL")


let age = 16
let isStudent = true
let hasDiscountCard = false

switch(true){
    case age < 6:
        console.log("Free ticket")
        break
    case age >= 6 && age < 17:
        console.log("Ticket price: 5 GEL")
        break
    case isStudent || !hasDiscountCard:
        console.log("Ticket price: 8 GEL")
        break
    default:
        console.log("Ticket price: 12 GEL")
        break
}

