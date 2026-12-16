import { Link } from "react-router";
import "./checkout-header.css";
import "./CheckoutPage.css";
import { centsToDollar } from "../../utils/money";
import { useEffect, useState } from "react";
import axios from "axios";
import { formatDate } from "../../utils/date";

export function CheckoutPage(prop) {
  const { cart } = prop;

  const [delOpt, setDelOpt] = useState([]);
  const [payment, setPayment] = useState(null);

  useEffect(() => {

    const deliveryOption = async () => {
      const response = await axios.get("http://localhost:8080/deliveryOptions");
      setDelOpt(response.data);
    }

    deliveryOption();

    const paymentSummary = async () => {
      const response = await axios.get("http://localhost:8080/cartitems/payment-summary");
      setPayment(response.data)
    }

    paymentSummary();
  }, []);

  let totoalQuantity = 0;
  cart.map((c) => {
    totoalQuantity += c.quantity;
  });
  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <a className="return-to-home-link" href="/">
              {totoalQuantity} items
            </a>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">
            {delOpt.length > 0 &&
              cart.map((c) => {
                const selectedDeliveryOption = delOpt.find((d) => {
                  return d.id === c.deliveryOptionId;
                });

                return (
                  <div key={c.productId} className="cart-item-container">
                    <div className="delivery-date">
                      Delivery date:{" "}
                      {formatDate(selectedDeliveryOption.expectedDeliveryDate)}
                    </div>

                    <div className="cart-item-details-grid">
                      <img className="product-image" src={c.product.image} />

                      <div className="cart-item-details">
                        <div className="product-name">{c.product.name}</div>
                        <div className="product-price">
                          {centsToDollar(c.product.priceCents)}
                        </div>
                        <div className="product-quantity">
                          <span>
                            Quantity:{" "}
                            <span className="quantity-label">{c.quantity}</span>
                          </span>
                          <span className="update-quantity-link link-primary">
                            Update
                          </span>
                          <span className="delete-quantity-link link-primary">
                            Delete
                          </span>
                        </div>
                      </div>

                      <div className="delivery-options">
                        <div className="delivery-options-title">
                          Choose a delivery option:
                        </div>
                        {delOpt.map((d) => {
                          return (
                            <div key={d.id} className="delivery-option">
                              <input
                                type="radio"
                                checked={d.id === c.deliveryOptionId}
                                className="delivery-option-input"
                                name={`delivery-option-${c.productId}`}
                              />
                              <div>
                                <div className="delivery-option-date">
                                  {formatDate(d.expectedDeliveryDate)}
                                </div>
                                <div className="delivery-option-price">
                                  {d.priceCents === 0
                                    ? "FREE Shipping"
                                    : "$" + d.priceCents}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="payment-summary">
            <div className="payment-summary-title">Payment Summary</div>

            <div className="payment-summary-row">
              <div>Items ({payment?.totalQuantity ?? 0}):</div>
              <div className="payment-summary-money">
                {centsToDollar(payment?.productCostCents ?? 0)}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">
                {centsToDollar(payment?.shippingCostCents ?? 0)}
              </div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">
                {centsToDollar(payment?.totalBeforeTaxCents ?? 0)}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">
                {centsToDollar(payment?.taxCents ?? 0)}
              </div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">
                {centsToDollar(payment?.totalCostCents ?? 0)}
              </div>
            </div>

            <button className="place-order-button button-primary">
              Place your order
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
