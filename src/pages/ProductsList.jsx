import { useEffect, useState } from "react";
import RecipeCard from "../components/ProductCard";
import axiosInstance from "../apis/config";
const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const nextPage = () => setPage((prev) => prev + 1);

  console.log(products);
  useEffect(() => {
    const skip = (page - 1) * limit;
    axiosInstance
      .get(`/products?limit=${limit}&skip=${skip}`)
      .then((res) => setProducts(res.data.products))
      .catch((error) => console.log(error));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <>
      <h2>products list</h2>
      <hr />
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {products?.map((products) => {
          return (
            <div className="col" key={products.id}>
              <RecipeCard productItem={products} />
            </div>
          );
        })}
      </div>
      <div className="d-flex justify-content-center gap-3 my-4">
        <button className="btn btn-secondary" onClick={() => setPage(1)}>
          1
        </button>
        <button className="btn btn-secondary" onClick={() => setPage(2)}>
          2
        </button>
        <button className="btn btn-dark" onClick={nextPage}>
          Next
        </button>
      </div>
      <hr />
    </>
  );
};

export default ProductsList;
