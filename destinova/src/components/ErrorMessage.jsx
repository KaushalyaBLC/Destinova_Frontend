import Logo from "../assets/coloredlogo.png";

// Friendly error state with an optional "Try again" button.
const ErrorMessage = ({ message, onRetry }) => (
  <div
    className="d-flex flex-column justify-content-center align-items-center text-center text-light px-3"
    style={{ minHeight: "60vh" }}
    role="alert"
  >
    <img src={Logo} alt="" width={100} />
    <h5 className="mt-3">Something went wrong</h5>
    <p className="text-secondary" style={{ maxWidth: 480 }}>
      {message}
    </p>
    {onRetry && (
      <button type="button" className="btn btn-outline-light mt-2" onClick={onRetry}>
        Try again
      </button>
    )}
  </div>
);

export default ErrorMessage;
