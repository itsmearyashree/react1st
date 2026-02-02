//DATA TYPES
// let a=10;
// let str="hello";
// let isok =true;
// let arr=[1,2,3];
// let obj ={name : "DEn",age:20};// key value pair needs object
// let empty =null;
// let b;

// console.log(typeof (a));//number
// console.log(typeof (str));//string
// console.log(typeof (isok));//boolean
// console.log(typeof (arr)); //obj
// console.log(typeof (empty));//obj
// console.log(typeof (obj));//obj
// console.log(typeof (b));//undefined
//.......................................
//EQUALITY OPERATOR
// console.log(5=='5'); //string and integer.. true
// console.log(5==='5'); // strict equality so... false
//LOOPS
// //1
// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }
// //2 while OR do while loop used when we don't know number of operatitions priorily -> ODD LOOP
// // also operation pe control like print ke baad i++ or pehle.
// //updation ko apne according krna hai while is best //OPTIMISATION
// let i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }
// //3
// let j = 1;
// do {
//     console.log(j);
//     j++;
// } while (j <= 5);

// //4
// let ar = [10, 20, 30, 40];

// for (let val of ar) {
//     console.log(val);
// }
// //5
// let obj = {a: 1, b: 2, c: 3};

// for (let key in obj) {
//     console.log(key, obj[key]);
// }
// //FOR EACH loop
// let ary = [1, 2, 3, 4];

// ary.forEach((element)=>console.log(element));

//....................
//FUNCTION or METHODS
// used when you call it , perform set of instructuons
// function greet(){
//    console.log("Hello maam");
// }
// //call
// greet();
// //actully given value while calling a function arguments while other are parameters
// function add(a,b){
//    return a+b;
// }
// //console.log(add(1,9));
// let c=add(2,3);
// console.log(c);
// console.log(add(1,9));