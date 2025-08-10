
// ~~~~~~~~~~~~~~ check palidrome ~~~~~~~~~~~~~~

// let checkPalidrome = word => word.split('').reverse().join('') === word

// console.log(checkPalidrome('malayalam'));

// ~~~~~~~~~~~~~~ reverce integer ~~~~~~~~~~~~~~

// let reverseInt = number => parseInt(number.toString().split('').reverse().join(''));

// console.log(reverseInt(123456));

// ~~~~~~~~~~~~~~ capitalize string ~~~~~~~~~~~~~~

// const  capitalize =  word => word.toLowerCase().trim().split(' ').map(val => `${val[0].toUpperCase()}${val.slice(1)}`).join(' ');
// console.log(capitalize('hello mAHn mY name is jinan'));

// ~~~~~~~~~~~~~~ fizz buzz ~~~~~~~~~~~~~~

// const fizzbuzz = n =>{
//     for(let i=1;i<=n;i++){
//         if(i%5===0&&i%3===0){
//             console.log('FizzBuzz');
//         }else if(i%3===0){
//             console.log('Fizz');
//         }else if(i%5===0){
//             console.log('Buzz');
//         }else{
//             console.log(i);
//         }
//     }
// }
// fizzbuzz(20)

// ~~~~~~~~~~~~~~ max profit ~~~~~~~~~~~~~~

// const findMaxProfit = prices => {
//     let minPrice = prices[0];
//     let maxProfit = 0;
//     for(let price of prices){
//         if(price<minPrice){
//             minPrice = price;
//         }else{
//             const profit = price - minPrice;
//             if(profit>maxProfit){
//                 maxProfit = price;
//             }
//         }
//     }
//     return maxProfit;
// }

// console.log(findMaxProfit([7, 2, 5, 3,1, 4]))

// ~~~~~~~~~~~~~~ split array in to chunks ~~~~~~~~~~~~~~


// let splitArray = (arr,size)=>{
//     let chunks = [] ;
//     let i = 0;
//     while(i<arr.length){
//         chunks.push(arr.slice(i,i+size))
//         i+=size;
//     }
//     return chunks
// }

// console.log(splitArray([1,2,3,4,5,6,7,8,9],3))

// ~~~~~~~~~~~~~~ two sum ~~~~~~~~~~~~~~

// const twoSum = (numbers,target)=>{
//     for(let i=0;i<numbers.length;i++){
//         for(let j=i+1;j<numbers.length;j++){
//             if(numbers[i]+numbers[j]===target){
//                 return [i,j]
//             }
//         }
//     }
// }

// console.log(twoSum([2,7,11,15],9));