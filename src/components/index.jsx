import { useEffect, useState } from "react"
import './style.css';



export default function LoadMoreButton() {

  const [loading, setloading] = useState(false);
  const [products, setproducts] = useState([]);
  const [count, setcount] = useState(0);
  const [disableBtn, setdisableBtn] = useState(false);

  async function fetchproducts() {
    try {
      setloading(true)
      const response = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${count === 0 ? 0 : count * 20
        }`
      );

      const result = await response.json();

      if (result && result.products && result.products.length) {
        setproducts((prevdata) => [...prevdata, ...result.products]);

        setloading(false);
      }

      console.log(result);
    } catch (e) {
      console.log(e);
      setloading(false);
    }
  }
  useEffect(() => {
    fetchproducts();
  }, [count]);
  useEffect(() => {
    if (products && products.length === 100) setdisableBtn(true);
  }, [products]);

  if (loading) {
    return <div>Loading data ! please wait</div>
  }

  return <div className="load-more-container">
    <div className="product-container">
      {
        products && products.length ?
          products.map((item => <div
            className="product"
            key={item.id}>
            <img src={item.thumbnail}
              alt={item.title} />
            <p>{item.title}</p>
          </div>))
          : null}
    </div>
    <div className="button-container">
      <button disabled={disableBtn} onClick={() => setcount(count + 1)}>load more</button>{
        disableBtn ? <p>You have reached to 100 products</p> : null
      }
    </div>
  </div>
}