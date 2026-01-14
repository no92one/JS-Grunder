const lista = [
    10, 
    "HEJ HEJ", 
    [ 1, "NEJ"], 
    { name: "Kalle"},
    false,
    null
]

console.log(lista)

const number = [1, 2, 3, 4, 5];

number.splice(2, 0, 8, 9);  // Ta bort ett element vid index 2 och lägg till 8
console.log(number);  // Output: [1, 2, 8, 4, 5]


const kvadrater = number.map((x, index) => {
    console.log(`${index + 1}. ${x * x}`) 
    return x * x
});

console.log(kvadrater);  // Output: [1, 4, 9, 16, 25]