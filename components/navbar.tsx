'use client'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ThemeToggle from './ThemeToggle';

function CustomNavbar() {
    const [expanded, setExpanded] = useState(false);

    return (
        <Navbar expand="lg" className="bg-white shadow-sm" expanded={expanded} onToggle={setExpanded}>
            <Container>
                <Navbar.Brand href="#home" className="fw-bold text-gradient fs-3">
                    TechInnovate
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="me-auto my-2 my-lg-0" style={{ maxHeight: '100px' }} navbarScroll>
                        <Nav.Link href="#home" className="fw-semibold mx-2">Home</Nav.Link>
                        <Nav.Link href="#about" className="fw-semibold mx-2">About</Nav.Link>
                        <Nav.Link href="#services" className="fw-semibold mx-2">Services</Nav.Link>
                        <Nav.Link href="#work" className="fw-semibold mx-2">Work</Nav.Link>
                        <Nav.Link href="#contact" className="fw-semibold mx-2">Contact</Nav.Link>
                    </Nav>    
                    <ThemeToggle />
                    <Form className="d-flex ms-3">
                        <Form.Control 
                            type="search"
                            placeholder="Search..."
                            className="me-2 rounded-pill"
                            aria-label="Search"
                        />
                        <Button variant="outline-primary" className="rounded-pill">Search</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default CustomNavbar;