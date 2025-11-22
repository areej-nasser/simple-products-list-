import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center my-5">
      <h3 className="text-dark ">404 - Page not found</h3>
      <Link to="/" className="text-dark-emphasis fs-5 fst-italic">
        Back to home
      </Link>
    </div>
  );
}
