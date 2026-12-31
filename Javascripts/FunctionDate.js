// const now = new Date();
// const now2 = Date.now()//it show milli seconds
// console.log(now)

// console.log(now.toString())
// console.log(now.getFullYear())

// //0 :jan , 1 :fab .. ..... .. .. . . .
// // 1:mon , 2:tue   .. . . .. . . .. 

// console.log(now2)


////////////////////////////////////FUNCTIONS//////////////////////

function greeting(){
    console.log("HEllo world")
}

greeting()



function add( a , b){
    return a+b
}

console.log(add(4,5))//call and print 


//rest operator 

//rest operator it will take all the value in array form 

function addnumber(...a){

    return a
}

console.log(addnumber(4,5,6,4,5,0,55,5,5))

/////////////////////EXPRESION FUNCITON//////////////

const greet = function(){
    console.log("Hellow ")

    return 12

}

console.log(greet)

///////////////////////////arrow function /////////////////////////////

const e = ()=>{
    console.log("hello");
}

e()


///////-------------------------------------------------------------

// const sqr = (num)=> num *num
const sqr = num =>num*num

//both are arrow function when we pass single paramert it also work like first function 
console.log(sqr(4));


//----------------------------------------------------------------

// IIFE



(function hello(){
    console.log("hello");
})();

//it will use imedetely running any function kind to database connect file when you call it work

// -------------------------------------------------------------

//callback 


//in this process we call first function inside the second function function 

//or passing function as value of second function 
function gret(){
    console.log("hello gret");
}

function meet(callback){
    console.log("Hellow meet")
    callback()
    console.log("Its done bro")

}

meet(gret)//passing function as perameter 


//also some topic are left



/////////////CALLBACK////////////////////////


