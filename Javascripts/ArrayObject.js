// console.log("Hello ")

// //ARRAYS

// let marks = [1,2,3,6,4]
// console.log(marks.length)
// marks.push(54)
// marks.pop()

// //add start 
// marks.unshift(39,44)//it could add doulbe value at same time 

// // marks.shift() // delete from start 

// for(let x of marks){
//     console.log(x)
// }

// console.log(marks)

let marks = [1, 2, 3, 6, 4]
console.log(marks)

// let a = marks.slice(2, 4);//it return porstion but not included last value
let a = marks.splice(2,1) //it include last value
console.log(a)
console.log(marks.includes(4));


//////////////////////////////////OBJECTS////////////////////////////////////


let student = {
    name:"Bhuvneshwar",
    age:24,
    roll:365,
}

student.adhar = 4564// it add the new key in object with value
delete student.adhar;//it delete the key 

console.log(student);//print obj
console.log(student.name)//access obj value
console.log(student["name"]) //access obj value


//prints all keys

console.log(Object.values(student));
console.log(Object.keys(student));
console.log(Object.entries(student))//return 2d form 

for(let ans of Object.entries(student)){
    console.log(ans);
}


