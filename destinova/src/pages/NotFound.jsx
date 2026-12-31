import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import Logo from "../assets/coloredlogo.png";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-dark min-vh-100 d-flex flex-column">
      <Helmet>
        <title>Page not found | Destinova</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <NavigationBar />
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center text-light px-3">
        <img src={Logo} alt="" width={100} />
        <h3 className="mt-3">Page not found</h3>
        <p className="text-secondary">The page you are looking for doesn&apos;t exist or has moved.</p>
        <button type="button" className="btn btn-outline-light" onClick={() => navigate("/")}>
          Back to home
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
