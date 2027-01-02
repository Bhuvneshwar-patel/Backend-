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

//what is callback and we pass function inside the function that called a callback function 

// ----------------------------------------------------------------------------------------------------------------

const arr = [1,2,3,4,5,6]

arr.forEach((l,num,k)=>{
    console.log(l,num,k)
})

//forEach loop print value index and full arr at same time make variables only === value , index , fullAr

//---------------------------------------------------------------------------

//filter 
//this return those value are graterr and it will put in ans 

const arr2 = [8,4,54,7,9,55,1,5,5,41,2]

const ans = arr2.filter((num)=> num>50)
console.log(ans);

//----------=========================================================

//map it return new array

const arr3 = [4,5,4,7,9,2]

const newarr = arr3.map((num)=>num*3)

console.log(newarr);
// ------------------==================================================

//reducer function   it return sum all value in arr

const arr4 = [1,2,3,4]

const sum = arr4.reduce((accumulator,num)=>{
    return accumulator+num
},0)

console.log(sum)
// --------------====================================================
 
//SET  it return unique value 

const arr5 = [9,4,5,7,8,0,1,2,1]

const set = new Set(arr5)

set.add(45)//add new value in set 

console.log(set.has(45));//value present so return true 
console.log(set)


