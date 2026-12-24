'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const displayMovements = function(movements) {
  containerMovements.innerHTML = " ";

  movements.forEach(function(mov , i){
    const type  = mov > 0 ?  'deposit' : 'withdrawal';
    
    const html = 
     `<div class="movements__row">
          <div class="movements__type movements__type--${type}">${i+1} ${type}</div>
          
          <div class="movements__value">${mov}€</div>
        </div>`;
    
    containerMovements.insertAdjacentHTML("afterbegin" , html);
    


  })
   
}


// displayMovements(account1.movements);


const calcDisplayBalance = function(acc) {
  
  acc.balance = acc.movements.reduce((acc , mov) => acc + mov , 0);
     
  labelBalance.textContent = `${acc.balance} , EUR`
  }
// calcDisplayBalance(account1.movements);


const calcDisplaySummary = function(acc) {
   const  incomes = acc.movements.filter(mov=> mov > 0)
                             .reduce((acc, mov) => acc + mov , 0);

     labelSumIn.textContent = `${incomes}`;

     const out = acc.movements.filter(mov => mov < 0)
                          .reduce((acc , mov) => acc + mov , 0 );
                      
      labelSumOut.textContent = `${Math.abs(out)}`;
   
      const interest =  acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit *acc.interestRate) /100)
    .filter((int , i , arr) => {
    
      return int >= 1;
    })
    .reduce((acc , int) => acc + int , 0)
    
    labelSumInterest.textContent  = `${interest}`;
                         

} 
// calcDisplaySummary(account1.movements);


const createUserName = function (accs){
 accs.forEach(function(acc){
  acc.username = acc.owner
                .toLowerCase()
                .split(' ')
                .map(word => word[0])
                .join('');

 });
};

createUserName(accounts);


console.log(accounts);

let currentAccount;

const updateUI = function(acc) {
     //display movements
     displayMovements(acc.movements);
     //display balance
     calcDisplayBalance(acc);
     //display summery
     calcDisplaySummary(acc);
}


btnLogin.addEventListener('click' , function(e){
   e.preventDefault();

   console.log('login');

  currentAccount =  accounts.find(acc => acc.username === inputLoginUsername.value);
   console.log(currentAccount);
  

   if(currentAccount?.pin === Number(inputLoginPin.value)){
      //display ui and welcme message and  
       labelWelcome.textContent = `welcome back , ${currentAccount.owner.split(' ')[0]}`;
      //display movements

     console.log('LOGIN');
     containerApp.style.opacity = 100;
     inputLoginUsername.value = inputLoginPin.value = '';
     inputLoginPin.blur();
   
    updateUI(currentAccount);
     };

});


btnTransfer.addEventListener('click' , function(e){
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(acc=> acc.username === inputTransferTo.value);
  console.log(amount , receiverAcc);
  inputTransferAmount.value = inputTransferTo.value = '';

if(amount > 0 &&
  receiverAcc &&
   currentAccount.balance >= amount &&
  receiverAcc?.username !== currentAccount.username ){
   currentAccount.movements.push(-amount);
   receiverAcc.movements.push(amount);
   console.log('transfer');
   updateUI(currentAccount);
  }

});

btnClose.addEventListener('click' , function(e){
  e.preventDefault();
  if(inputCloseUsername.value === currentAccount.username && Number(inputClosePin.value) === currentAccount.pin){
    const index = accounts.findIndex(acc => acc.username === currentAccount.username);
     console.log(index);

     accounts.splice(index , 1);

     containerApp.style.opacity = 0;

   }
   inputClosePin.value = inputCloseUsername.value = '';




})

//find index method 







/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// insert adjecent html element in the dom has 4 types 



// beforebegin

// element 
// afterbegin 
//   foo
// beforeend
// element encodeURI
// afterend 





// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

// let arr = ['a' , 'b' ,'c' , 'd' , 'e'];

// console.log(arr.slice(2));
// //in splice first paramneter works same as th4e slice  but the second one is used to tell the number of pramater we want ti dekete 
// // and the splice is used to tell  how many chnages to be made

// console.log(arr.splice(-1));
// console.log(arr.slice(-1));
// console.log(arr);

//map , filter and reduce 
//map is used ro chnage every single value to some value by some operations 

 // filrer is used to filter out the value 
// reduce is used to give one single output by doing some  one value 

const arr =[23, 11, 64];

console.log(arr[0]);
console.log(arr.at(0));

// if we dnt knw the lenght


console.log(arr[arr.length -1]);
console.log(arr.slice(-1));
console.log(arr.splice(-1));

console.log(arr.at(-1));

//looping arrays and forEach 



const movements = [200 , 450 , -400 , 3000 , -650 , -130 , 70 , 1300];

for(const [i, movement] of movements.entries()) {
     if(movement  > 0) {
         console.log(`Movement ${i+1} you deposited ${movement}`);


     }
     else {
         console.log(`Movement ${i+1} you withdrew  ${Math.abs(movement)}`);

     }
    }

   
   console.log('_________FOREACH_____________');
    movements.forEach(function( movement ,index, array){
         if(movement  > 0) {
         console.log(` Movement ${index+1} you deposited ${movement}`);


     }
     else {
         console.log(`Movement ${index+1}  you withdrew  ${Math.abs(movement)}`);

     }
    });



    //0: function(200)
    //1 : function(450)
    //2 : functio(400)
    //...



    const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);


currencies.forEach(function(value , key , map){
   console.log(`${key} : ${value}`);
})

const currenciesUnique= new Set(['USD' , 'GBP' , 'USD' , 'EUR' ,'EUR']);
console.log(currenciesUnique);

currenciesUnique.forEach(function(value , key , map){
   console.log(`${key} : ${value}`);

   //for set there is not key so  both first and the second varibe give the sam result 

})


 const eurToUsd = 1.1;
//  const movementsUSD = movements.map(function(mov){
//      return mov * eurToUsd;
//  });

const movementsUSD = movements.map((mov) => mov * eurToUsd);

 console.log(movements);
 console.log(movementsUSD);


 const movementUSDfor = [];
 for(const mov of movements) movementUSDfor.push(mov * eurToUsd);

 console.log(movementUSDfor);
 


const movementsDescriptions = movements.map(
  (mov, i) =>
    `Movement ${i + 1}: You ${mov > 0 ? 'deposited' : 'withdrew'} ${Math.abs(
      mov
    )}`
);
console.log(movementsDescriptions);


const deposits = movements.filter(function(mov) {
   return mov > 0;

});

console.log(movements);
console.log(deposits);


const depositFor = [];
for (const  mov of movements ) if (mov  > 0) depositFor.push(mov);


console.log(depositFor);


const withdrawers  = movements.filter(function(mov){
    return mov < 0;
});

console.log(withdrawers);


// const balance  = movements.reduce(function(acc , cur , i , arr){
//   console.log(`Iteration  ${i} : ${acc}`);  
//   return acc + cur;
//   } , 0);

const balance  = movements.reduce((acc , cur)=>acc + cur, 0);

  console.log(balance);


  let balance2 =0;

for(const mov of movements) balance2 += mov;

console.log(balance2);




//maximum value 


const max   = movements.reduce((acc , mov) =>{
   if(acc > mov) {
      return acc;
   }
     return mov;
} , movements[0]);




const firstwithdrawal = movements.find(mov => mov < 0);

console.log(movements);
console.log(firstwithdrawal);
console.log(accounts);


const account = accounts.find(acc => acc.owner === 'Jessica Davis');
console.log(account);

