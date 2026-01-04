import Card from "react-bootstrap/Card";
import "./Home_Introcard.css";
import absolutlyfree from "../images/absolutlyfree.gif";
import ratings from "../images/ratings.png";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { API_BASE_URL } from "../config";
import Swal from "sweetalert2";
import axios from "axios";
import Modal from "react-bootstrap/Modal";
import logo from "../images/logo.png";
import html5Logo from "../images/html5_logo.png";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function IntroCard() {
  // Here we adding the modal for login
  const [showlogin, setShowLogin] = useState(false);

  const handleCloseLogin = () => setShowLogin(false);
  const handleShowLogin = () => setShowLogin(true);

  //   Here we adding the ,odal for sign up
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // ..............................SIGNUP FUNCTIONALITY   .....................................

  //setting up use state for fullname ,password and email
  const [fullName, SetFullName] = useState("");
  const [email, SetEmail] = useState("");
  const [password, SetPassword] = useState("");
  const [street, SetStreet] = useState("");
  const [homeAddress, SetHomeAddress] = useState("");
  const [state, SetSate] = useState("");
  const [country, SetCountry] = useState("");
  //setting up loading animation
  const [loading, SetLoading] = useState(false);
  //signup event
  const signup = (event) => {
    // event.preventDefault();
    SetLoading(true);
    const requestData = {
      fullName: fullName,
      email,
      password,
      street,
      homeAddress,
      state,
      country,
    };
    axios
      .post(`${API_BASE_URL}/api/user/signup`, requestData)
      .then((result) => {
        debugger;
        if (result.status === 201) {
          SetLoading(false);
          Swal.fire({
            icon: "success",
            title: "User signed up successfully",
          });
        }
        // closing the signup modal :
        handleClose();
        // showing the  login modal :
        handleShowLogin();

        SetFullName("");
        SetEmail("");
        SetPassword("");
        SetStreet("");
        SetHomeAddress("");
        SetCountry("");
        SetSate("");
      })
      .catch((error) => {
        console.log(error);
        SetLoading(false);
        Swal.fire({
          icon: "error",
          title: "Signup failed , Please try again later",
        });
      });
  };

  // .........................................LOGIN FUNCTIONALITY.................................

  // Admin Login Toggle
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  //declaring Dispatch
  const dispatch = useDispatch();
  //declaring Navigation
  const navigate = useNavigate();
  //login event
  const login = (event) => {
    // event.preventDefault();

    SetLoading(true);
    const requestData = { email, password };

    // Determine endpoint based on mode
    const endpoint = isAdminLogin ? `${API_BASE_URL}/api/admin/login` : `${API_BASE_URL}/api/user/login`;
    console.log(`Attempting ${isAdminLogin ? 'ADMIN' : 'USER'} login to:`, endpoint);

    axios
      .post(endpoint, requestData)
      .then((result) => {
        if (result.status === 200) {
          SetLoading(false);

          //here we are creating a local storage for user data
          localStorage.setItem("token", result.data.result.token);
          const userData = result.data.result.user;
          // Ensure admin has a role
          if (isAdminLogin) userData.role = 'admin';

          localStorage.setItem("user", JSON.stringify(userData));

          //dispatching the data to the redux store here
          dispatch({ type: "LOGIN_SUCCESS", payload: userData });

          //swal start
          let timerInterval;
          Swal.fire({
            icon: "success",
            title: isAdminLogin ? "Welcome Admin!" : "Logging you in..... ",
            html: isAdminLogin ? "Accessing Admin Panel..." : `<img width="200" height="200" src="https://cdnb.artstation.com/p/assets/images/images/021/011/023/original/tejal-panchal-pussy-cat.gif?1570027735" alt="not available"/>`,
            timer: 2500,
            timerProgressBar: true,
            didOpen: () => {
              Swal.showLoading();
            },
            willClose: () => {
              clearInterval(timerInterval);
            },
          });

          SetLoading(false);
          // Redirect based on role
          if (isAdminLogin) {
            navigate("/admin-dashboard");
          } else {
            navigate(`/assignments`); // Changed from communitypage as per recent updates
          }
        }
      })
      .catch((error) => {
        console.log(error);
        SetLoading(false);
        const errorMsg = error.response && error.response.data && error.response.data.error ? error.response.data.error : "Login failed. Server might be down.";
        Swal.fire({
          icon: "error",
          title: errorMsg,
          text: isAdminLogin ? "Please check your admin credentials." : "Please check your credentials.",
        });
      });
  };

  return (
    <div>
      <div className="gfg-card" id="introcard">
        <div style={{ textAlign: "center", padding: "20px" }}>
          <h1 style={{ fontSize: "3rem", fontWeight: "700", color: "var(--gfg-dark-green)" }}>
            Welcome to <span style={{ color: "#F3912E" }}>CipherSchools</span>
          </h1>
          <h3 style={{ fontSize: "1.5rem", color: "var(--gfg-text-light)", marginTop: "10px" }}>
            The Future of Learning
          </h3>

          <div className="mt-4">
            <img
              style={{ width: "100%", maxWidth: "600px", borderRadius: "8px" }}
              src={ratings}
              alt="Ratings"
            />
          </div>

          <div className="row justify-content-center mt-5">
            {localStorage?.getItem("user") ? (
              <Button
                className="gfg-btn-primary"
                style={{ width: "240px" }}
              >
                Explore Courses
              </Button>
            ) : (
              <div className="d-flex justify-content-center gap-3">
                <Button
                  className="gfg-btn-primary"
                  onClick={handleShowLogin}
                  style={{ minWidth: "150px" }}
                >
                  Login <i className="fa-solid fa-right-to-bracket ms-2"></i>
                </Button>

                <Button
                  className="btn btn-outline-success"
                  onClick={handleShow}
                  style={{ minWidth: "150px", fontWeight: "600" }}
                >
                  Sign Up <i className="fa-solid fa-user-plus ms-2"></i>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/**modal working  */}
      <Modal
        show={showlogin}
        onHide={handleCloseLogin}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header style={{ border: "none" }} closeButton>
          <Modal.Title>
            <img src={logo} alt="logo" />
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Card.Title
            style={{
              textAlign: "center",
              fontWeight: "700",
              color: "#F3912E",
            }}
          >
            <i className="fa-solid fa-right-to-bracket"></i>&nbsp;Login{" "}
          </Card.Title>
          <br></br>
          <div className="form-floating mb-3">
            <input
              value={email}
              onChange={(ev) => SetEmail(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Email"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-user"></i>E mail
            </label>
          </div>
          <div className="form-floating mb-3">
            <input
              value={password}
              onChange={(ev) => SetPassword(ev.target.value)}
              type="password"
              className="form-control"
              id="floatingInput"
              placeholder="Password"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-lock"></i>Password
            </label>
          </div>
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="adminLoginCheck"
              checked={isAdminLogin}
              onChange={(e) => setIsAdminLogin(e.target.checked)}
            />
            <label className="form-check-label text-muted" htmlFor="adminLoginCheck">
              Login as Admin
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="primary"
            onClick={() => {
              login();
            }}
            style={{ width: "100%", backgroundColor: "#F3912E" }}
          >
            Login
          </Button>
          {/*Adding the loading animation on top of the card  */}
          {loading ? (
            <div className="row">
              <div className="col-md-12">
                {/*Adding spinner code from bootstrap */}
                <div className="spinner-border text-warning" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-2  d-grid">
            <button
              onClick={handleCloseLogin}
              className="custom-btn custom-btn-white"
              style={{ width: "100%", border: "none" }}
            >
              <span className="text-muted fs-6">Don't have an account?</span>
              <span style={{ color: "#F3912E" }} onClick={handleShow}>
                Sign Up
              </span>
            </button>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Modal for sign up  */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header style={{ border: "none" }} closeButton>
          <Modal.Title>
            <img src={logo} alt="logo" />
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Card.Title
            style={{
              textAlign: "center",
              fontWeight: "700",
              color: "#F3912E",
            }}
          >
            <i className="fa-solid fa-right-to-bracket"></i>&nbsp;Sign Up{" "}
          </Card.Title>
          <br></br>
          <div className="form-floating mb-3">
            <input
              value={fullName}
              onChange={(ev) => SetFullName(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Full Name"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-user"></i>&nbsp;Full Name
            </label>
          </div>
          <div className="form-floating mb-3">
            <input
              value={email}
              onChange={(ev) => SetEmail(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Email"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-envelope"></i>&nbsp;Enter E mail
            </label>
          </div>
          <div className="row">
            <div className="col-12" style={{ fontWeight: "600" }}>
              Address
            </div>
            <br></br>
          </div>
          <div className="form-floating mb-3">
            <input
              value={street}
              onChange={(ev) => SetStreet(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Street"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-street-view"></i>&nbsp;Street
            </label>
          </div>
          <div className="form-floating mb-3">
            <input
              value={homeAddress}
              onChange={(ev) => SetHomeAddress(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Appartment/Suite//Home Addres"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-building-user"></i>
              &nbsp;Appartment/Suite//Home Addres
            </label>
          </div>
          <div className="form-floating mb-3">
            <input
              value={state}
              onChange={(ev) => SetSate(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="state"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-group-arrows-rotate"></i>
              &nbsp;state
            </label>
          </div>
          <div className="form-floating mb-3">
            <input
              value={country}
              onChange={(ev) => SetCountry(ev.target.value)}
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Country"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-earth-americas"></i>
              &nbsp;Country
            </label>
          </div>
          <div className="col-12" style={{ fontWeight: "600" }}>
            Password
          </div>
          <div className="form-floating mb-3">
            <input
              value={password}
              onChange={(ev) => SetPassword(ev.target.value)}
              type="password"
              className="form-control"
              id="floatingInput"
              placeholder="Password"
            />
            <label htmlFor="floatingInput">
              <i className="fa-solid fa-lock"></i>&nbsp;Set Password
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            onClick={() => {
              signup();
            }}
            variant="primary"
            style={{ width: "100%", backgroundColor: "#F3912E" }}
          >
            Sign Up
          </Button>
          {/*Adding the loading animation on top of the card  */}
          {loading ? (
            <div className="row">
              <div className="col-md-12">
                {/*Adding spinner code from bootstrap */}
                <div className="spinner-border text-warning" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-2  d-grid">
            <button
              onClick={handleClose}
              className="custom-btn custom-btn-white"
              style={{ width: "100%", border: "none" }}
            >
              <span className="text-muted fs-6">Already have an account?</span>
              <span style={{ color: "#F3912E" }} onClick={handleShowLogin}>
                Login
              </span>
            </button>
          </div>
        </Modal.Footer>
      </Modal>
    </div >
  );
}

export default IntroCard;
