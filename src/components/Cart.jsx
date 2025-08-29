import React, { useState, useRef } from 'react'
import './Cart.css'
import empty from '../assets/cart/empty-cart.png'
import closeimg from '../assets/cart/close.png'
import product from '../assets/cart/product.jpg'
import { useStore } from './Context/CartContext'

const Cart = ({ close }) => {
  const { cart, removeFromCart, clearCart } = useStore();
  const [invoiceVisible, setInvoiceVisible] = useState(false);
  const invoiceRef = useRef(null);

  // Calculate total
  const totalAmount = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  // ✅ Print only invoice with inline styles
  const handlePrint = () => {
    if (!invoiceRef.current) return;

    const printContents = invoiceRef.current.innerHTML;
    const printWindow = window.open("", "", "width=800,height=600");

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
            }

            .invoice-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }

            .invoice-table th, .invoice-table td {
              border: 1px solid black !important;
              padding: 8px 12px;
              text-align: center;
            }

            .invoice-table th {
              background: #f2f2f2 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            h2 {
              text-align: center;
              margin-bottom: 10px;
            }

            p {
              text-align: center;
              margin-bottom: 20px;
            }

            .invoice-actions {
              display: none; /* Hide buttons in print */
            }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="rightcart">
      {/* Header */}
      <div className="close" onClick={close}>
        <img src={closeimg} alt="close" />
        <p>Bag</p>
      </div>

      {/* If cart is empty */}
      {cart.length === 0 ? (
        <div className="empty-cart">
          <img src={empty} className="empty-cartimg" alt="empty" />
          <p>Your shopping bag is empty!</p>
          <span>
            Looks like you haven’t added anything to your bag. Let’s change that.
          </span>
          <button onClick={close}>Back to shopping</button>
        </div>
      ) : (
        <>
          {!invoiceVisible ? (
            <>
              {/* Cart Items */}
              <div className="items-cart">
                {cart.map((item, index) => (
                  <div className="added-item" key={index}>
                    <img src={item.image || product} alt={item.brand || "product"} />
                    <div className="cart-detailss">
                      <div className="title-descr">
                        <span className="cart-title">{item.brand || "Top"}</span>
                        <span className="cart-item-desc">
                          {item.description || "Lorem ipsum dolor sit amet."}
                        </span>
                      </div>
                      <div className="size-qty">
                        <div className="size-item">
                          <p className="size-qty">Size</p>
                          <p className="value">{item.size || "L"}</p>
                          <p className="size-qty">Qty</p>
                          <p className="value">{item.quantity || 1}</p>
                        </div>
                        <span className="cart-item-desc">7 Day Return</span>
                      </div>
                    </div>

                    {/* Remove button */}
                    <div
                      className="close-btn"
                      onClick={() => removeFromCart(item.id)}
                      style={{ cursor: "pointer" }}
                    >
                      ✖
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Summary */}
              <div className="bottom-ckt">
                <div className="pay-amount">
                  <p className="amount">You Pay: </p>
                  <span className="drk-amt">₹ {totalAmount}</span>
                </div>
                <div className="button-chkt">
                  <button
                    className="ckt-btn"
                    onClick={() => setInvoiceVisible(true)}
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </>
          ) : (
            // ✅ Invoice
            <div className="invoice-box" ref={invoiceRef}>
              <h2>Invoice</h2>
              <p>Date: {new Date().toLocaleDateString()}</p>
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, i) => (
                    <tr key={i}>
                      <td>{item.brand || "Product"}</td>
                      <td>{item.quantity || 1}</td>
                      <td>₹{item.price || 0}</td>
                      <td>₹{(item.price || 0) * (item.quantity || 1)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="3"><strong>Grand Total</strong></td>
                    <td><strong>₹{totalAmount}</strong></td>
                  </tr>
                </tbody>
              </table>

              <div className="invoice-actions">
                <button onClick={() => setInvoiceVisible(false)}>Back</button>
                <button onClick={handlePrint}>Print</button>
                <button
                  onClick={() => {
                    clearCart();
                    setInvoiceVisible(false);
                  }}
                >
                  Confirm Order
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;
