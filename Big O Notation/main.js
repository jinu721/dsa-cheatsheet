
// ~~~~~~~~~~~ o(n) ~~~~~~~~~~~~~~~~~~

// const users = ['jinan','wikky','john','sebastian'];

// let findUser = (users)=>{
//     for(let i=0;i<users.length;i++){
//         if(users[i]==='john'){
//             console.log(`Found user : ${users[i]}`)
//         }
//     }
// }

// findUser(users);


// ~~~~~~~~~~~ o(1) ~~~~~~~~~~~~~~~~~~

// const users = ['jinan','wikky','john','sebastian'];

// let findUser = (users,index) => users[index];

// console.log(findUser(users,2));

// ~~~~~~~~~~~ o(n^2) ~~~~~~~~~~~~~~~~~~


// const numbers = [1,2,3,4,5,6,7,8,9];

// let findPairs = (numbers)=>{
//     for(let i=0;i<numbers.length;i++){
//         for(let j=i+1;j<numbers.length;j++){
//             console.log(`Parir : ${numbers[i]} : ${numbers[j]}`)
//         }
//     }
// }

// findPairs(numbers);