function add (num1 , num2){
    return num1+num2
}

function mul(num1, num2){
    return num1*num2
}

function sub(num1 , num2){
    return num1-num2
}


function calculator(num1, num2,callback){
    console.log("I m doing calculation")
    const result = callback(num1, num2)
    console.log(`your result ${result}`)
}

calculator(12,2,mul)


// ----------------------------------------------------------------------------------------------------------------

const arr = [1,2,3,4,5,6]

arr.forEach((num)=>{
    console.log(num,)
})

//forEach loop print value index and full arr at same time make variables only === value , index , fullArr