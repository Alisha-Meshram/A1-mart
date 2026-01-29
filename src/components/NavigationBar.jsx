import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { PiShoppingCartFill } from "react-icons/pi";
import logo from '../assets/logo.png'
import { Link } from 'react-router-dom';
import { FaHeart } from "react-icons/fa";
function NavigationBar({cart}) {
  return (
    <Navbar expand="lg" className="bg-body-dark border border-1 border-dark">
      <Container>
        <Navbar.Brand as={Link} to={'/'}><img style={{height:'70px', width:'70px'}} src={logo} alt='a1' /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
           
          <Nav.Link  as={Link} to={'/wishlist'}><FaHeart size={32} /></Nav.Link>
            <Nav.Link as={Link} to={'/cart'} ><PiShoppingCartFill size={32} /><sup style={{padding:'5px',fontSize:'1rem',backgroundColor:'#2980b9',height:'25px',width:'25px',borderRadius:'100%',fontWeight:'bold'}}> {cart.length}</sup></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;