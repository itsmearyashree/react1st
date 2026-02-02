 //check even 
// arr = [1,2,3,29,54,87,95,33];
// function check(ele){
//    if(ele%2==0)
//       console.log(ele);
// }

//  arr.forEach((element)=>(check(element)));
 //OBJECT CONDT CAN BE MUTABLE but can't be reassigned 
//  const obj={name:"den"};
//  console.log(obj.name);
//  obj.name="rich"
//  console.log(obj.name);
//OBJECT
// function greet (name){
//    console.log("hello "+ name);
//    console.log(`helloo ${name}`); //BACKTICKS

// }

// greet("arya");
//factorial by exp function
// const factorial=function(n){
//    if(n==1 || n==0)
//       return 1;
//    else return n*factorial(n-1);
// }
//  console.log(factorial(5));

// //fiboo by exp function
//  const fibonacci = function(n) {
//    if (n === 0) return 0;
//    if (n === 1) return 1;
//    else return fibonacci(n - 1) + fibonacci(n - 2);
// }
// console.log(fibonacci(6)); 

// //normal function se
// function fibonacci2(n) {
//    if (n === 0) return 0;
//    if (n === 1) return 1;
//    else return fibonacci2(n - 1) + fibonacci2(n - 2);
// }
// console.log(fibonacci2(6)); 

// //function in obj
// const sales="Toya";
// function Types(name){
//     return name==="Honda"?name:"Sorry";
// }

// const car={mycar:"sat",getcar:Types("Honda"),special:sales};
// console.log(car.mycar);
// console.log(car.getcar);
// console.log(car.special);

//FOR IN LOOP use object rather then array
// const student={name:"Rom",age:21,hobby:"music"};
// for(const key in student){
// console.log(key,student[key]);
// }

// arr=[11,31,21,24,30];
// for(const key in arr){
//     console.log(arr[key]);
// }
//FOR OF LOOP
// for(const char of "java"){ 
//    console.log(char);
// }
//VOWELS
// let vowels = "aeiouAEIOU";
// let count = 0;

// for (let ch of "javah") {
//     if (vowels.includes(ch)) {
//         count++;
//     }
// }

// console.log(count);

// const colors =["red","yellow","blue"];
// for(const[indx,color] of colors.entries()){
//    console.log(indx,color);
// }
