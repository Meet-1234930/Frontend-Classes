// // // {let a=10,b=10;}
// // // console.log(a+b);

// // // {var a=10,b=10;}
// // // console.log(a+b);

// // {const a=10,b=10;}
// // console.log(a+b);
// // let a=10;
// // console.log(a);
// // a=20;
// // console.log(a);

// // console.log(a);
// // let a=20;

// // let num=10;//number
// // let str='Hello';//strin
// // let arr=[1,2,3];
// // let obj={name:"Meet",age:20};
// // console.log(typeof num);
// // console.log(typeof str);
// // console.log(typeof arr);
// // console.log(typeof obj);
// // console.log(typeof a);
// // console.log(typeof emp);
// // console.log(typeof isok);

// // function  sqr(){
// //     let a=20,b=30;
// //     console.log(a*b);
// // }
// // sqr(); 

// // function greet(){
// // }
// // greet();
// // function add(a,b){
// //     return a+b;
// // }
// // var result=add(2,3);
// // console.log(result);
// // console.log(add(2,3));

// const person={key:"Hello"};
// console.log(person.key);
// person.key="Bye";
// console.log(person.key);

// const arr=["Html","Css","Js"];
// console.log(arr);
// arr.push("Python");
// console.log(arr);


// const sales="Toyta";
// function carType(name){
//     return name === "Honda"?name:"Sorry we dont sell this car";
// }
// const car={carn:"City",getCar:carType("Honda"),Special:sales}
// console.log(car.carn);
// console.log(car.getCar);
// console.log(car.special);


// const color=["Red","Green","Blue"];
// color.forEach((i)=>console.log(i));

// let num=[10 ,20, 30, 40];
// num.forEach(function(value,index){
//     num[index]=value+3;
// });

// console.log(num);
// for(const i in num){
//     num[i]=num[i]+3;
// }
// console.log(num);

// for(const i in color){
//     console.log(i,color[i]);
// }

// const user={name:"Meet",age:20,Hobby:"cricker"};
// for(const index in user){
//     console.log(index,user[index]);

// }


// const language=["Html","Css","Js"];
// for(const i of language){
//     console.log(i);
// }


function greet(){
    console.log("Welcome");
}
function execute(){
    fn()
}
execute(greet());
//marginTop: 
const number=[1,2,3];
const newnumber=number.map(function(n){
return n*2;
})
console.log(number);

//filter: 
const newnum=number.filter((h)=>h%2==0)