// Q2. print numbers from 10 to 1 using a while loop.

// for(let i = 10; i>0;  i--){
//     console.log(i);
    

// }

// Q3 print even numbers from 1 to 20 using a for loop.

//  for(let i =1; i < 21; i++){
    // if (i % 2 === 0); {
        // console.log(i);    
    // }
// }

// Q4. print odd numbers from 1 to 15 using a while loop.

// let i = 1;
// while(i<16){
//     if(i%2 === 1){
//         console.log(i);
        
//     }
//     i++;
// }

// Q5. PRINT THE multiplication table of 5 (i.e,.5 x 1 = 5... 5 x 10 = 50)

// for (let i = 1; i < 11; i++){
//     console.log(`5 * ${i} = ${5*i}`);
    
// }

// Q6. find the sum of numbers from 1 to 100 using a loop.

// let sum = 0;

// for (let i = 1; i < 101; i++){
//     sum = sum + i;
// }

// console.log(sum);

// Q7. print all numbers between 1 to 50 that are divisible by 3.

// for (let i = 1; i<51; i++){
//     if(i%3 === 0){
//         console.log(i);
        
//     }
// }

// Q8. ask the user for a number and print whethr each 
// number from 1 to that number is even or odd.

// (e.g "1 is odd", "2 is even",...)

// let val = prompt("give a number");

// for (let i = 1; i<= val; i++) {
//     if(i % 2 === 0) {
//         console.log(`$(i) is even`);
//     } else {
//         console.log(`${i} is odd`);
//     }
// }

// Q9. count how many numbers between 1 to 100 are 
// divisible by both 3 and 5.

// for (let i = 1; i < 101; i++) {
//     if (i % 3 === 0 && i % 5 === 0){
//         console.log(i);
        
//     }
// }



// Q1. stop at first multiple of 7 

// write a loop from 1 to 100 that:
// . prints each number 
// . stops completly when it finds the first number 
// divisible by 7

// for (let i = 1; i<101; i++){
//     console.log(i); `1`
//     if(i%7 === 0){
//         break;
//     }
// }


// Q2. skip multiples of 3

// write a loop from 1 to 20 that:
// .skips numbes divisible by 3
// . prints all others

// ? use continue 

// expected output:
// 1 3 5 7 9 

// let count = 0;
// for (let i = 1; i < 101; i++) {
//     if (i % 2 === 1){
//         count++;
//         console.log(i);
//     }
//     if (count === 5) break;
// }