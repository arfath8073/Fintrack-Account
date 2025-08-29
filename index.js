// let x="tap"
// console.log(x)
// console.log(typeof x)

// Normal Function 
// function convertTemperature(temp,unit ='c'){
//     if(unit == 'c'){
//         let res = (temp *9/5) + 32
//         console.log(res)
//     }
//     else if(unit == 'f'){
//         let res = (temp -32) * 9/5
//         console.log(res)
//     }
//     else{
//         console.log(`invalid input`)
//     }
// }

// convertTemperature(30,'c')
// convertTemperature(40,'f')
// convertTemperature(60,'a')
// convertTemperature(30)

//Function Expression 
// let convert = function (temp,unit ='c'){
//     if(unit == 'c'){
//         let res = (temp * 9/5) + 32
//         console.log(res)
//     }
//     else if(unit == 'f'){
//         let res = (temp -32) * 9/5
//         console.log(res)
//     }
//     else{
//         console.log('Invalid Input')
//     }
// }

// convert(40,'c')
// convert(80,'f')
// convert(40)

// Arrow Function
let convertAdd = (temp,unit = 'c') => {
    if(unit == 'c'){
        let res = (temp * 5/9) + 32
        console.log(res)
    }
    else if(unit =='f'){
        let res = (temp -32) * 5/9
        console.log(res)
    }
    else{
        console.log('Invalid Input')
    }
}

convertAdd(50,'c')
convertAdd(80,'f')
convertAdd(50)