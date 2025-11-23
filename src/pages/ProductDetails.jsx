import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../apis/config";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cart";

export default function ProductDetails() {
  const [product, setProduct] = useState();
  const params = useParams();

  console.log(params);
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance
      .get(`/products/${params.id}`)
      .then((res) => setProduct(res.data))
      .catch((error) => console.log(error));
  }, [params]);

  if (!product) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  // console.log(product);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        productId: product.id,
        price: product.price,
        quantity: 1,
        title: product.title,
        thumbnail: product.thumbnail,
      })
    );
    // alert("Product added to cart");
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

              <button className="btn btn-dark mt-2" onClick={handleAddToCart}>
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
