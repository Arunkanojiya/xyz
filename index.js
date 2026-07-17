// let a = 5;
// let b = a++ + ++a;
// console.log(b); 


// console.log(a);
// var a = 10;
// function a() { }

// let x = (() => {
//     return 9;
// })();
// console.log(x);



// let m = 5;
// let n = m++;
// let o = m + 1;
// console.log(m, n, o);


// var a = 200;
// {
//     var a = 400;
// }
// let b = a;
// {
//     let b = -400;
// }
// console.log(b);;


// let numbers = [1, 2, 3, 4, 5];
// let abc = numbers.reduce((item) => item=2);
// console.log(abc);



// freeze
const obj = {
    x:1,
    y:{
        z:2
    }
}

Object.freeze(obj);
obj.y.z=3;
obj.x=2
console.log(obj.x);

console.log(obj.y.z);
