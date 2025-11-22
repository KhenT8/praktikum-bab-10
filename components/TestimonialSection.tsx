"use client"
import { Container, Row, Col, Card } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';

interface Testimonial {
    name: string;
    role: string;
    company: string;
    content: string;
    rating: number;
}

export default function TestimonialSection() {
    const testimonials: Testimonial[] = [
        {
            name: "Sarah Johnson",
            role: "Marketing Director",
            company: "TechCorp Inc.",
            content: "Working with TechInnovate transformed our digital presence. Their team delivered beyond our expectations with exceptional attention to detail.",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "CEO",
            company: "StartUp Ventures",
            content: "The mobile app they developed for us increased our user engagement by 300%. Professional, reliable, and highly skilled team!",
            rating: 5
        },
        {
            name: "Emily Rodriguez",
            role: "Product Manager",
            company: "Global Solutions",
            content: "Outstanding service from start to finish. They understood our vision and executed perfectly. Will definitely work with them again.",
            rating: 5
        }
    ];

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < rating ? "text-warning" : "text-muted"}>
                ★
            </span>
        ));
    };

    return (
        <section className="py-5 bg-white">
            <Container>
                <Row className="mb-5">
                    <Col md={12} className="text-center">
                        <h2 className="display-4 fw-bold text-gradient">Client Testimonials</h2>
                        <p className="lead text-muted">What our clients say about our work</p>
                    </Col>
                </Row>
                <Row>
                    <Col md={10} className="mx-auto">
                        <Carousel indicators={false} interval={5000}>
                            {testimonials.map((testimonial, index) => (
                                <Carousel.Item key={index}>
                                    <Card className="border-0 shadow-lg custom-card">
                                        <Card.Body className="p-5 text-center">
                                            <div className="mb-4">
                                                {renderStars(testimonial.rating)}
                                            </div>
                                            <blockquote className="blockquote mb-4">
                                                <p className="fs-4 fst-italic text-muted">
                                                    "{testimonial.content}"
                                                </p>
                                            </blockquote>
                                            <div className="d-flex align-items-center justify-content-center">
                                                <div className="avatar-fallback rounded-circle d-flex align-items-center justify-content-center me-3" 
                                                     style={{ width: '60px', height: '60px' }}>
                                                    <span className="text-white fw-bold fs-5">
                                                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                                                    </span>
                                                </div>
                                                <div className="text-start">
                                                    <h5 className="mb-1 fw-bold">{testimonial.name}</h5>
                                                    <p className="text-muted mb-0">{testimonial.role}, {testimonial.company}</p>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}