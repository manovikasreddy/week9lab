import "./CardSummary.css";

function CartSummary({cart}){

const total = cart.reduce((sum,item)=>sum+item.price,0);

return(

<div className="cart">

<h2>Cart Summary</h2>

<p>Total Items: {cart.length}</p>

<p className="total">Total Price: ₹{total}</p>

</div>

)

}

export default CartSummary;
