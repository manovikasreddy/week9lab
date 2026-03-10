import { useState } from "react";
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";
import "./App.css";

function App(){

const [cart,setCart] = useState([]);

const products = [
 {
  id:1,
  name:"Laptop",
  price:50000,
  image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"
 },
 {
  id:2,
  name:"Mobile",
  price:20000,
  image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
 },
 {
  id:3,
  name:"Headphones",
  price:2000,
  image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
 }
];

const addToCart = (product)=>{
 setCart([...cart,product]);
}

return(

<div className="app">

<h1 className="title">React Testing Store</h1>

<ProductList products={products} addToCart={addToCart}/>

<CartSummary cart={cart}/>

</div>

)

}

export default App;
