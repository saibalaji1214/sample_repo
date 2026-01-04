import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
function TopNavbar() {
  // declarind useNavigate
  const navigate = useNavigate();
  //selector
  const user = useSelector((state) => state.user);

  //function
  const toprofile = () => navigate(`/profilepage/${user._id}`);
  //function
  const tohome = () => navigate("/home");
  //go to search API
  const ToSearch = () => navigate("/search");
  //go to search API
  const Tocommunity = () => navigate("/communitypage");
  return (
    <>
      {["sm"].map((expand) => (
        <Navbar
          key={expand}
          expand={expand}
          style={{
            height: "70px",
            width: "100%",
            position: "fixed",
            top: "0px",
            zIndex: "1000",
            backgroundColor: "var(--gfg-green)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}
          className="mb-3"
          variant="dark"
        >
          <Container fluid>
            <Navbar.Brand href="#" onClick={tohome} style={{ color: "white", fontWeight: "bold", fontSize: "24px" }}>
              <i className="fa-solid fa-code"></i> CipherSchools
            </Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  Menu
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-center flex-grow-1 pe-3">
                  <Nav.Link onClick={tohome} style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Home</Nav.Link>
                  <Nav.Link href="/courses" style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Courses</Nav.Link>
                  <Nav.Link href="/tests" style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Tests</Nav.Link>
                  <Nav.Link href="/chat" style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Chat</Nav.Link>
                  <Nav.Link href="/certificate" style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Certificate</Nav.Link>

                  {localStorage.getItem("token") && (
                    <Nav.Link onClick={() => navigate("/assignments")} style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>Assignments</Nav.Link>
                  )}

                  {localStorage.getItem("token") && (
                    <Nav.Link onClick={ToSearch} style={{ color: "white", fontWeight: "500", fontSize: "18px" }}>
                      <i className="fa-brands fa-searchengin"></i> Search
                    </Nav.Link>
                  )}
                </Nav>

                <Form className="d-flex align-items-center">
                  {localStorage.getItem("token") ? (
                    <Nav.Link className="d-flex align-items-center" style={{ color: "white", fontWeight: "600" }} onClick={toprofile}>
                      <img
                        style={{
                          width: "35px",
                          height: "35px",
                          border: "2px solid white",
                          borderRadius: "50%",
                          marginRight: "10px",
                          objectFit: "cover"
                        }}
                        src={user.profileImg}
                        alt="user"
                      />
                      {user.fullName}
                    </Nav.Link>
                  ) : (
                    <Button
                      style={{
                        backgroundColor: "var(--gfg-dark-green)",
                        border: "1px solid white",
                        color: "white",
                        fontWeight: "500",
                        padding: "5px 20px"
                      }}
                      onClick={() => navigate('/home')} // Redirect to home where login modal is present
                    >
                      Login / Sign Up
                    </Button>
                  )}
                </Form>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}
    </>
  );
}

export default TopNavbar;
