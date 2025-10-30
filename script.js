// //Problem 1:Find the Sum of All Elements in an Array
// function sumOFarray(...arr) {
//     let sum = 0;
//     for (let i = 0; i <= arr.length - 1; i++) {
//         sum += arr[i]
//     }
//     console.log(sum)
// 
// sumOFarray(2, 5, 3, 45, 34)




// //Problem 2:Find Maximum and Minimum in an Array
// function findMixandMin(...arr) {
// let mix = arr[0];
//     let min = arr[0];
//     for (let i = 0; i <= arr.length - 1; i++) {
//         if (mix < arr[i]) {
//             mix = arr[i];
//         }if(min>arr[i]){
//             min = arr[i]
//         }
//     }
//     console.log(min);
//      console.log(mix);
// }
// findMixandMin(12, 45, 2, 67, 33)


// //Problem 3: Count Even and Odd Numbers in an Array
// function countEvenOdd(...arr) {   
//     let even=0;
//     let odd =0;
//     for (let i = 0; i < arr.length; i++) {

//         if (arr[i]>0) {
            
//             if (arr[i]%2===0) {
//                 even++
//             } else {
//                 odd++
//             }
//         }
//     }
//     console.log("Even Numbers:",even,   "Odd Numbers:",odd)
// countEvenOdd(2,7,8,-2,3,6,4,8,5,11)




// //Problem 4: Reverse an Array Without Using reverse()
// function reverseArray(...arr) {
//     console.log("Original Array:", arr);
//     let reverse =[];
//     for (let i = arr.length-1; i>=0; i--) {
       
//         reverse.push(arr[i])
//     }
//     console.log("Reversed Array:", reverse);
    
// } 
// reverseArray(10, 20, 30, 40, 50)