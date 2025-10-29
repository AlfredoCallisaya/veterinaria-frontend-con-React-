import React from 'react';
import { Navbar as BsNavbar, Container, Nav, Dropdown } from 'react-bootstrap';

const Navbar: React.FC = () => {
  return (
    <BsNavbar bg="white" expand="lg" className="border-bottom">
      <Container fluid className="px-3">
        <BsNavbar.Brand href="#">VetSystem</BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="top-navbar" />
        <BsNavbar.Collapse id="top-navbar">
          <Nav className="ms-auto">
            <Dropdown align="end">
              <Dropdown.Toggle variant="light" id="dropdown-user">
                Admin
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Perfil</Dropdown.Item>
                <Dropdown.Item>Cerrar sesión</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
