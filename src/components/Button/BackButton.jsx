import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();
  return (
    <Button
      type="back"
      onClick={(e) => {
        e.preventDefault();
        // GOES BACK BY 1 PAGE!
        navigate(-1);
      }}
    >
      &larr; Back
    </Button>
  );
}

export default BackButton;
