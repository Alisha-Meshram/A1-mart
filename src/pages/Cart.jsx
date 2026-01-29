import { useState } from "react";
import { Button } from "react-bootstrap";
import { RxCross2 } from "react-icons/rx";

const Cart = ({ cart, removeCart, setCart }) => {
  function Increment(id) {
    setCart((prev) => {
      return prev.map((item) => {
        return item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item;
      });
    });
  }

  function Decrement(id) {
    setCart((prev) => {
      return prev.map((item) => {
        return item.id === id && item.quantity > 1
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item;
      });
    });
  }

  const subTotal = cart.reduce((sum, item) => {
    return sum + item.price * (item.quantity || 1);
  }, 0);

  const deliveryCharge = subTotal  <500 && subTotal> 0? 80 : 0;

  const total = subTotal + deliveryCharge;
  
  const totalItem=cart.reduce((total,item)=>{
return total +(item.quantity || 1)
  },0)
  return (
  
    <div className="d-flex m-5 gap-5">
      <section className="w-100">
        {cart.map((items) => {
          return (
            <div
              key={items.id}
              className="border border-2 border-dark p-2"
              style={{ position: "relative" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  cursor: "pointer",
                }}
                onClick={() => {
                  removeCart(items.id);
                }}
              >
                <RxCross2 size={30} />
              </div>

              <img
                style={{ height: "100px", width: "100px" }}
                src={items.image}
                alt={items.title}
              />
              <h4>{items.title}</h4>

              <button
                onClick={() => {
                  Increment(items.id);
                }}
              >
                +
              </button>
              <span> {items.quantity} </span>
              <button
                onClick={() => {
                  Decrement(items.id);
                }}
              >
                -
              </button>

              <p>{items.price}</p>
              <p>total Price:{items.price * items.quantity}</p>
            </div>
          );
        })}
      </section>
      <section
        className="w-100 "
        style={{ border: "1px solid black", padding: "1rem" }}
      >
        <h1>Total</h1>
        <div>
          <h2>Summery</h2>
          <p>Total item: {totalItem}</p>
          <p>Sub Total: ₹{subTotal}</p>
          <p>Delivery Charges: ₹{deliveryCharge}</p>
          <p>Total Amount: ₹{total}</p>

          <button>Checkout</button>
        </div>
      </section>
    </div>
  );
};

export default Cart;
