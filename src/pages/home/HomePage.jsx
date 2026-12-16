import { Header } from '../../components/Header';
import { centsToDollar } from "../../utils/money";
import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";

export function HomePage(prop) {

  const {cart} = prop;
  const [products, setProducts] = useState([]);

  useEffect(() => {

    const prodcuts = async () => {
      const response = await axios.get("http://localhost:8080/products");
      setProducts(response.data);
    }
    prodcuts();
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>

      <Header cart={cart}/>

      <div className="home-page">
        <div className="products-grid">
          {products.map((m) => {
            return (
              <div key={m.id} className="product-container">
                <div className="product-image-container">
                  <img className="product-image" src={m.image} />
                </div>

                <div className="product-name limit-text-to-2-lines">
                  {m.name}
                </div>

                <div className="product-rating-container">
                  <img
                    className="product-rating-stars"
                    src={`images/ratings/rating-${m.rating.stars * 10}.png`}
                  />
                  <div className="product-rating-count link-primary">
                    {m.rating.count}
                  </div>
                </div>

                <div className="product-price">
                  {centsToDollar(m.priceCents)}
                </div>

                <div className="product-quantity-container">
                  <select>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                </div>

                <div className="product-spacer"></div>

                <div className="added-to-cart">
                  <img src="images/icons/checkmark.png" />
                  Added
                </div>

                <button className="add-to-cart-button button-primary">
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
