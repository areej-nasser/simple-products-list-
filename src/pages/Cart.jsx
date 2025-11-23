import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../store/slices/cart";
export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // const handleDelete = () => {
  //   dispatch(
  //     removeFromCart({
  //       productId: item.id,
  //       price: item.price,
  //       title: item.title,
  //     })
  //   );
  //   alert("Product added to cart");
  // };

  return (
    <>
      <div className="container my-5">
        <h2 className="mb-4 text-center">Your Cart</h2>

        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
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
                  <td width="120">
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
                    {item.quantity} x ${item.price} =
                    <span className="text-success ms-1">
                      ${item.quantity * item.price}
                    </span>
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-danger btn-sm"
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
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              <tr className="table-secondary fw-bold">
                <td colSpan="2"></td>
                <td className="text-center">Total Items</td>
                <td>{cart.totalItems}</td>
              </tr>

              <tr className="table-secondary fw-bold">
                <td colSpan="2"></td>
                <td className="text-center">Total Price</td>
                <td>${cart.totalPrice}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
