"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { useState } from 'react';

function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Container className='py-5' id="contact">
            <Row className='justify-content-center'>
                <Col md={8} lg={6}>
                    <Card className="text-center p-4 border-0 shadow">
                        <Card.Body>
                            <h2 className="display-5 fw-bold mb-3">Get In Touch</h2>
                            <p className="text-muted mb-4">Ready to start your project? Contact us today for a free consultation!</p>
                            <Form onSubmit={handleSubmit} className="mt-3 p-3 text-start">
                                <Form.Group className="mb-3" controlId="formName">
                                    <Form.Label className="fw-semibold">Full Name</Form.Label>
                                    <Form.Control 
                                        type="text" 
                                        name="name"
                                        placeholder="Enter your full name" 
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="rounded-pill"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Label className="fw-semibold">Email Address</Form.Label>
                                    <Form.Control 
                                        type="email" 
                                        name="email"
                                        placeholder="Enter your email" 
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="rounded-pill"
                                    />
                                </Form.Group>    
                                <Form.Group className="mb-4" controlId="formMessage">
                                    <Form.Label className="fw-semibold">Your Message</Form.Label>
                                    <Form.Control 
                                        as="textarea" 
                                        rows={6} 
                                        name="message"
                                        placeholder="Tell us about your project..." 
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        style={{ borderRadius: '15px' }}
                                    />
                                </Form.Group>
                                <div className="text-center">
                                    <Button variant="primary" type="submit" className="btn-custom btn-lg px-5">
                                        Send Message
                                    </Button>
                                </div>
                            </Form> 
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;