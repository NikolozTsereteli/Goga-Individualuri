// 1)შექმენი function expression გადაეცი ორი პარამეტრი სიგანე და სიმაღლე და დააბრუნოს ფუქნციამ მათი ნამრავლიო

const area = function(width, height) {
    return width * height
}

console.log(area(5, 6))


// 2)შექმენი arrow funqction გადაეცი 1 პარამეტრი name და დააბრუნე "your name is good" მაშინ თუ name ის სიგრძე 4 ზე მეტია სხვა შემთხვევაში "bad name"  use shortened 


const arrow1 = name => name.length > 4 ? "your name is good" : "bad name" 

console.log(arrow1("Nika"))

// 3)შექმენი სია და შიგნით შეიყვანე 6 ელემენტი , შენი დავალებაა რომ კონსოლში გამოიტანო სიის სიგრძე

// ამის შემდეგ სიის თავიდან და ბოლოდან ამშალე ელემენტები

// ამის შემდეგ სიის ბოლოში დაამატე true და false

// შემდეგ სიის თავში დაამატე , "gigilo" 

// ბოლოს დალოგე სია და სიის სიგრძე


let arr1 = [1, 2, 3, 4, 5, 6]

console.log(arr1.length)

arr1.shift()

arr1.pop()

arr1.push(true, false)

arr1.unshift("gigilo")

console.log(arr1, arr1.length)
