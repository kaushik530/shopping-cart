import useCart from "../hooks/useCart";

function CartPage() {
  const { cartProducts, totalPrice, loading, error, removeFromCart } = useCart();

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <main className="cartPage">
      <h1>Your Cart</h1>

      {cartProducts.length === 0 ? (
        <p className="emptyCart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cartList">
            {cartProducts.map((product) => (
              <article className="cartCard" key={product.id}>
                <img src={product.image} alt={product.title} />
                <div className="cartCardInfo">
                  <h2>{product.title}</h2>
                  <p>₹{product.price.toFixed(2)} each</p>
                  <p>Quantity: {product.quantity}</p>
                </div>
                <p className="cartItemTotal">
                  ₹{(product.price * product.quantity).toFixed(2)}
                </p>
                <button
                  className="removeCartButton"
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>

          <section className="cartSummary">
            <span>Total</span>
            <strong>₹{totalPrice.toFixed(2)}</strong>
          </section>
        </>
      )}
    </main>
  );
}

export default CartPage;
