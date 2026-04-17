// import {useState} from 'react';
// import Header from './Components/Header';
// import ProductList from './Components/ProductList';
// import Cart from './Components/Cart';
// import Laptop from './assets/Laptop.png';
// import Phone from './assets/Phone.png';
// import Charger from './assets/Charger.png'
// import "./App.css"



// export default function App()

// {
// const [cart,setCart]=useState([]);
// const[totalAmt,setAmt] = useState(0);
// const products=[
//   {
//     id:1,
//     name:"Laptop"
//     price:80000,
//     image:Laptop
//   },
//   {
//     id:2,
//     name:"Mobile",
//     price:30000,
//     image:Phone
//   },{
//     id:3,
//     name:"Charger",
//     price:1000,
//     image:Charger
//   }a
// ];

// function addToCart(product)
// {
//   setCart([...cart,product]);
//   setAmt(totalAmt+product.price);
// }

// function removeFromCart(index)
// {
// const updatedCart=cart.filter((_,i)=>i!==index);
// setCart(updatedCart)
// }


//   return(
//     <div className='container'>
//       <Header cartCount={cart.length}/>
//       <ProductList products={products} addToCart={addToCart}/>
//       <Cart totalAmt={totalAmt} cart={cart} removeFromCart={removeFromCart}/>
//     </div>
//   );

// }

// import "./App.css";
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {''
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => setUsers(data))
//       .catch((error) => console.log(error));
//   }, []);

//   return (
//     <div>
//       <h1>User List</h1>

//       {users.map((user) => (
//         <div key={user.id}>
//           <p>Name: {user.name}</p>
//           <p>Email: {user.email}</p>
//           <p>City: {user.address.city}</p>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;




fetch('https://jsonplaceholder.typicode.com/posts/1', {
  method: 'PUT',
  body: JSON.stringify({
    id: 1,
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then((response) => response.json())
  .then((json) => console.log(json));