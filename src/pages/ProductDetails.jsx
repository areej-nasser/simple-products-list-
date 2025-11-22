import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../apis/config";

export default function ProductDetails() {
  const [product, setProduct] = useState();
  const params = useParams();

  console.log(params);

  useEffect(() => {
    axiosInstance
      .get(`/products/${params.id}`)
      .then((res) => setProduct(res.data))
      .catch((error) => console.log(error));
  }, [params]);

  const addToCart = () => {
    alert("Product added to cart");
  };

  return (
    <>
      <div className="card mb-3 mx-auto" style={{ maxWidth: "540px" }}>
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={product?.thumbnail}
              className="img-fluid rounded-start"
              alt={product?.title}
            />
          </div>

          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title">{product?.title}</h5>
              <p className="card-text">{product?.description}</p>

              <p className="card-text fw-bold">Price: ${product?.price}</p>

              <button className="btn btn-dark mt-2" onClick={addToCart}>
                Add to Cart
              </button>

              <p className="card-text mt-3">
                <small className="text-body-secondary">
                  Warranty Information: {product?.warrantyInformation}
                </small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
