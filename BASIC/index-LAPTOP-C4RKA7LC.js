// let count = 0;
// const nums = [0,1,2,3];
// nums.forEach(num=>{
//     if(nums){
//         count = count + 1;
//     }
// })
// console.log(count);


// const arr = ["arun","vivek","khushal","rahul"];
// const iterator = arr.values()
// for(const name of iterator){
//     console.log(name);   
// }
// const value = arr.fill("ajay",2,3)
// console.log(value);

// const obj = {
//     0: 'apple',
//     1: 'banana',
//     2: 'papaya',
//     length: 3
// }

// const arr = Array.from(obj);
// console.log(arr);

// const arr = ['a','b','c'];
// const value = arr.pop();
// console.log(value);
// console.log(arr);



// for (let i = 1; i <= 4; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.write(i)
//     }
//     document.write("<br>");
// }

// for (let i = 1; i <= 4; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.write(j + " ")
//     }
//     document.write("<br>");
// }


// let count = 1
// for (let i = 1; i <= 4; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.write(count + " ")
//         count++;
//     }
//     document.write("<br>");
// }


// Star Pattern 

// for(let i=1;i<=5;i++){
//     for(let j=1;j<=i;j++){
//         document.write("* ")
//     }
//     document.write("<br>")
// }



// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j >= i; j--) {
//         document.write("&nbsp;")
//     }
//     for (let k = 1; k <= i; k++) {
//         document.write("* ")
//     }
//     document.write("<br>")
// }


for (let i = 5; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
        document.write("* ")
    }
    document.write("<br>")
}





// let n = 5; // number of rows

// for (let i = 1; i <= n; i++) {
//     let line = "";

//     // First loop for spaces
//     for (let j = 1; j <= n - i; j++) {
//         line += " ";
//     }

//     // Second loop for stars
//     for (let k = 1; k <= i; k++) {
//         line += "*";
//     }

//     console.log(line);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let line = "";
//     for (let j = 1; j <= n - i; j++) {
//         line += "*";

//     }
//     console.log(line);

// }


// for (let i = 1; i <= 5; i++) {
//     let ascii = 65;
//     for (let j = 1; j <= i; j++) {
//         document.write(String.fromCharCode(ascii) + " ");
//         ascii++;
//     }
//     document.write("<br/>")
// }

// function factorial(n) {
//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//         result = result * i;
//     }
//     return result;
// }

// console.log(factorial(2));
// console.log(factorial(5));
// console.log(factorial(10));

