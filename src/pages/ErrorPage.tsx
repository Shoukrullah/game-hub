import { BsBug } from "react-icons/bs";
import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import Heading from "../components/Heading";
import NavBar from "../components/Navbar/NavBar";

function ErrorPage() {
  const error = useRouteError();
  return (
    <>
      <NavBar />
      <div className="error-page">
        <div className="error-page_first-container">
          <Heading size={30}>
            {isRouteErrorResponse(error)
              ? "This Page does not exist"
              : "Unexpected Error happened"}
          </Heading>
          <BsBug />
        </div>
        <Link className="link" to={"/"}>
          Go back to Home page
        </Link>
      </div>
    </>
  );
}

export default ErrorPage;
