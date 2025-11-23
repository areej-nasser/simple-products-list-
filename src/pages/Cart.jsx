import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../store/slices/cart";
export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <>
      <div className="container my-5">
        <h2 className="mb-4 text-center">Your Cart</h2>

        <div className="table-responsive shadow-sm rounded">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Title</th>
                <th scope="col" className="text-center">
                  Quantity
                </th>
                <th scope="col">Price</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {cart.items.map((item) => (
                <tr key={item.productId}>
                  <td style={{ width: "120px" }}>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="img-fluid rounded"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                      }}
                    />
                  </td>

                  <td className="fw-semibold">{item.title}</td>

                  <td className="text-center">{item.quantity}</td>

                  <td className="fw-bold">
                    {item.quantity} x ${item.price} ={" "}
                    <span className="text-success ms-1">
                      ${item.quantity * item.price}
                    </span>
                  </td>

                  <td className="text-center">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() =>
                        dispatch(
                          removeFromCart({
                            productId: item.productId,
                            price: item.price,
                            quantity: 1,
                          })
                        )
                      }
                    >
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))}

              <tr className="table-secondary fw-bold">
                <td colSpan="2"></td>
                <td className="text-center">Total Items</td>
                <td>{cart.totalItems}</td>
                <td></td>
              </tr>

              <tr className="table-secondary fw-bold">
                <td colSpan="2"></td>
                <td className="text-center">Total Price</td>
                <td>${cart.totalPrice}</td>
                <td></td>
              </tr>
            </tbody>
          </table>

          {cart.items.length === 0 && (
            <div className="text-center py-4 text-muted">
              Your cart is empty
            </div>
          )}
        </div>
      </div>
    </>
  );
}
