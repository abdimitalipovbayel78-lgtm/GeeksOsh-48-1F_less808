// const products = [
//   { name: "Хлеб", price: 50, inStock: true },
//   { name: "Сыр", price: 300, inStock: false },
//   { name: "Молоко", price: 80, inStock: true },
//   { name: "Мясо", price: 500, inStock: true }
// ];

// const fefe = products.filter(item => item.price > 50)
// console.log(fefe);

// const jiji = products.map(item => item.price)
// console.log(jiji);

// const yuy = products.reduce((acc, item) => acc + item.price, 0)
// console.log(yuy);

// const ui= document.querySelector("#hi")
// ui.textContent="лщлщ"

// const h1 = document.querySelectorAll("#jojo button") //("#jojo h1")
// h1.forEach(item =>{
//     item.textContent="ноава"
// })
// h1.forEach(item=>{
//     item.addEventListener("click",  () => {
//    item.textContent="jojo"
//     })
// })

// const input = document.querySelector('#kko');

// input.addEventListener('input', (event) => {
//   console.log('Сейчас в поле написано:', event.target.value);
// });

// document.addEventListener('keydown', (event) => {
//   if (event.key === 'Escape') {
//     console.log('Нажали Esc — закрываем окно');
//   }
// });

// const i = "|"
//  const ui=Number.parseInt("42px", 10)
//  const uk=	Number.parseFloat("12.5$")
//  const uj= (3.1415).toFixed(2)
//  const uo=Number.isNaN("abc")
//  const up=Math.floor(4.9)
//  const uu=Math.max(1, 9, 3)

// console.log(ui,i,  uk,i,  uj,i,  uo,i,  up,i,   uu);


// const timerId = setTimeout(() => {
//   console.log("Прошло 2 секунды");
// }, 2000); 

// clearTimeout(timerId);
// let sec = 0;
// const intervalId = setInterval(() => {
//   sec++;
//   console.log(sec);
// }, 1000);
// clearInterval(intervalId);
// const now = new Date();

// now.getHours();    
// now.getMinutes(); 
// now.getSeconds(); 
// now.getFullYear();
// now.getMonth();  

// function createCounter() {
//   let count = 0;

//   return function () {
//     count++;
//     return count;
//   };
// }

// const next = createCounter();
// console.log(next()); 
// console.log(next()); 

// function sumTo(n) {
//   if (n <= 1) return n;       
//   return n + sumTo(n - 1);     
// }

// console.log(sumTo(4)); 


// const add = (a, b) => a + b;


// const curriedAdd = (a) => (b) => a + b;

// const addTen = curriedAdd(10); 
// console.log(addTen(5));        
// console.log(curriedAdd(2)(3));
