// Functions
// JS da funksiyalar function kalit so'zi bilan boshlanadi
// parametr - funksiyaga kiruvchi ma'lumot - input          
// return - natija qaytarish
// return dan keyin hech qanday mumkin emas - output

// Function declaration
// function myFn(a) { // input
//     return a * 2 // output
// }

// console.log(myFn(10));

// function nameLength(name) {
//     return name.length
// }

// console.log(nameLength('Behruz'));
// console.log(nameLength('Siroj'));
// console.log(nameLength('Dilnoza'));  

function countSheep(num) {
    let arr = []
    let count = 0
    if(num>0){
        while(count < num) {
            arr.push(`${count+1} sheep...`)
        }
    } else {
        return ''
    }
return arr.join('')
}

countSheep(3)