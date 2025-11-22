"use client";
import { Container, Row, Col, Card } from 'react-bootstrap';

function ServiceSection() {
    const services = [
        {
            icon: "💻",
            title: "Web Development",
            description: "Custom web applications built with modern frameworks like Next.js, React, and TypeScript for optimal performance."
        },
        {
            icon: "📱",
            title: "Mobile Apps",
            description: "Cross-platform mobile applications developed using React Native for both iOS and Android platforms."
        },
        {
            icon: "🎨",
            title: "UI/UX Design",
            description: "User-centered design solutions that create engaging and intuitive digital experiences for your customers."
        }
    ];

    return (
        <Container className='my-5 py-5' id="services">
            <Row className='mb-5'>
                <Col md={12} className="text-center">
                    <h2 className="display-4 fw-bold text-gradient">Our Services</h2>
                    <p className="lead text-muted">Comprehensive digital solutions to transform your business</p>
                </Col>
            </Row>
            <Row>
                {services.map((service, index) => (
                    <Col md={4} className="mb-4" key={index}>
                        <Card className="custom-card h-100 text-center p-4 border-0 shadow">
                            <div className="service-icon">
                                <span className="fs-1">{service.icon}</span>
                            </div>
                            <Card.Body>
                                <Card.Title className="fw-bold fs-3 mb-3">{service.title}</Card.Title>
                                <Card.Text className="text-muted">
                                    {service.description}
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default ServiceSection;