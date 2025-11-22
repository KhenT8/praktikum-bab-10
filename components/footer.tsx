"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer id="footer" className="pt-5 pb-3">
            <Container>
                <Row>
                    {/* Our Products */}
                    <Col md={3} className="mb-4">
                        <h4 className="fw-bold mb-3">Our Products</h4>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="d-block py-1">Web Applications</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">Mobile Apps</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">E-Commerce</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">CMS Solutions</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">API Development</a></li>
                        </ul>
                    </Col>
                    {/* Quick Link */}
                    <Col md={3} className="mb-4">
                        <h4 className="fw-bold mb-3">Quick Links</h4>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#home" className="d-block py-1">Home</a></li>
                            <li className="mb-2"><a href="#about" className="d-block py-1">About Us</a></li>
                            <li className="mb-2"><a href="#services" className="d-block py-1">Services</a></li>
                            <li className="mb-2"><a href="#work" className="d-block py-1">Our Work</a></li>
                            <li className="mb-2"><a href="#contact" className="d-block py-1">Contact</a></li>
                        </ul>
                    </Col>
                    {/* Terms */}
                    <Col md={3} className="mb-4">
                        <h4 className="fw-bold mb-3">Company</h4>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="d-block py-1">Careers</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">Privacy Policy</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">Terms of Service</a></li>
                            <li className="mb-2"><a href="#" className="d-block py-1">Cookie Policy</a></li>
                        </ul>
                    </Col>
                    {/* Search + Social */}
                    <Col md={3} className="mb-4">
                        <h4 className="fw-bold mb-3">Newsletter</h4>
                        <Form className="mb-4">
                            <InputGroup>
                                <Form.Control 
                                    type="email" 
                                    placeholder="Your email address" 
                                    className="rounded-start-pill"
                                />
                                <Button variant="accent" className="rounded-end-pill px-3">
                                    <i className="bi bi-send"></i>
                                </Button>
                            </InputGroup>
                        </Form>
                        <h4 className="fw-bold mb-3">Follow Us</h4>
                        <ul className="list-unstyled d-flex gap-3">
                            <li><a href="#" className="social-icon"><i className="bi bi-facebook fs-4 text-white"></i></a></li>
                            <li><a href="#" className="social-icon"><i className="bi bi-twitter fs-4 text-white"></i></a></li>
                            <li><a href="#" className="social-icon"><i className="bi bi-instagram fs-4 text-white"></i></a></li>
                            <li><a href="#" className="social-icon"><i className="bi bi-linkedin fs-4 text-white"></i></a></li>
                            <li><a href="#" className="social-icon"><i className="bi bi-github fs-4 text-white"></i></a></li>
                        </ul>
                    </Col>
                </Row>
                {/* Copyright */}
                <Row className="mt-4 pt-3 border-top">
                    <Col md={12} className="text-center">
                        <p className="mb-0 text-muted">
                            All rights reserved.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>   
    )
}