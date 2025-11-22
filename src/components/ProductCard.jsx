import { useNavigate } from "react-router-dom";

export default function ProductCard(props) {
  const navigate = useNavigate();
  console.log(props);
  const { productItem } = props;

  const handleViewDetails = (idVal) => {
    navigate(`/product-details/${idVal}`);
  };

  return (
    <div className="card h-100">
      <img src={productItem?.thumbnail} className="card-img-top" alt="..." />
      <div className="card-body">
        {productItem?.stock !== 0 ? (
          <span className="badge text-bg-success"> Available</span>
        ) : (
          <span className="badge text-bg-danger"> Not Available </span>
        )}

        <h5 className="card-title">{productItem?.title}</h5>
        <p className="card-text">{productItem?.description}</p>
      </div>
      <div className="card-footer ">
        <div className="d-grid gap-2 col-6 mx-auto">
          <button
            className="btn btn-dark me-2"
            onClick={() => handleViewDetails(productItem.id)}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
