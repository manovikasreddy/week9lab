import "./ProductCard.css";

function ProductCard({product,addToCart}){

return(

<div className="product-card">
{product.image && (
<div className="product-image-wrap">
<img className="product-image" src={product.image} alt={product.name} />
</div>
)}

<h2>{product.name}</h2>

<p className="price">₹{product.price}</p>

<button
className="add-btn"
onClick={()=>addToCart(product)}
>
Add to Cart
</button>

</div>

)

}

export default ProductCard;
