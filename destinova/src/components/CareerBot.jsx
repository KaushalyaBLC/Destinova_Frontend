import { useState } from "react";
import BotAnimation from "./BotAnimation";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import { segment } from "../services/api";

const CareerBot = () => {
  const [career, setCareer] = useState("");
  const [response, setResponse] = useState("");
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setCareer(e.target.value);
    setResponse("");
  };

  const handleSubmit = () => {
    if (career.trim()) {
      navigate(`/career-vision/career/${segment(career)}`);
    } else {
      setResponse("Please enter a career to search.");
    }
  };

  const toggleInputVisibility = () => {
    setShowInput(!showInput);
  };

  return (
    <div className="position-fixed bottom-0 start-0 m-3" style={{ zIndex: 1000 }}>
      <div className="container d-flex" style={{ width: "300px" }}>
        <BotAnimation
          name="waiting"
          alt="Career Bot"
          width={100}
          className="mb-3 cursor-pointer"
          onClick={toggleInputVisibility}
        />
        <div>
          <div className="text-lg font-weight-bold text-light mb-2 bg-primary p-2 rounded">
            <Typewriter
              options={{
                strings: ["Click to ask me about any career!"],
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 1,
              }}
            />
          </div>

          {showInput && (
            <div>
              <input
                type="text"
                value={career}
                placeholder="Enter your career"
                onChange={handleInputChange}
                className="form-control mb-2"
                style={{
                  backgroundColor: "black",
                  border: "1px solid #ccc",
                  color: "#FFF",
                }}
              />
              <button onClick={handleSubmit} className="btn btn-danger">
                Ask
              </button>
              {response && <p className="text-warning small mt-2 mb-0">{response}</p>}
            </div>
          )}
        </div>
      </div>
      <style>
        {`
          input::placeholder {
            color: #6c757d !important;
          }
        `}
      </style>
    </div>
  );
};

export default CareerBot;
