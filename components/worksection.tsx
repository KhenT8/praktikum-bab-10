'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col, Badge } from 'react-bootstrap';

function WorkSection() {
    const projects = [
        {
            image: "/images/image-44.jpg",
            title: "E-Commerce Platform",
            description: "Full-stack e-commerce solution with payment integration, inventory management, and customer dashboard.",
            tags: ["React", "Node.js", "MongoDB"],
            link: "#"
        },
        {
            image: "/images/image-45.jpg",
            title: "Healthcare Mobile App",
            description: "Telemedicine application connecting patients with healthcare providers for remote consultations.",
            tags: ["React Native", "Firebase", "Stripe"],
            link: "#"
        },
        {
            image: "/images/image-46.jpg",
            title: "Corporate Website",
            description: "Modern corporate website with CMS, blog system, and integrated analytics for business growth.",
            tags: ["Next.js", "Contentful", "Google Analytics"],
            link: "#"
        }
    ];

    return (
        <Container className="py-5 text-white" id="work">
            <Row className='mb-5'>
                <Col md={12} className="text-center">
                    <h2 className="display-4 fw-bold">Featured Projects</h2>
                    <p className="lead">Check out our latest work and successful case studies</p>
                </Col>
            </Row>
            <Row>
                {projects.map((project, index) => (
                    <Col md={4} className="mb-4" key={index}>
                        <Card className="custom-card h-100 border-0">
                            <Card.Img 
                                variant="top" 
                                src={project.image}
                                style={{ height: '250px', objectFit: 'cover' }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="fw-bold text-dark">
                                    {project.title}
                                </Card.Title>
                                <Card.Text className="text-muted flex-grow-1">
                                    {project.description}
                                </Card.Text>
                                <div className="mb-3">
                                    {project.tags.map((tag, tagIndex) => (
                                        <Badge 
                                            key={tagIndex}
                                            bg="primary" 
                                            className="me-2 mb-2"
                                            style={{ background: 'var(--primary)' }}
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                                <Button variant="primary" className="btn-custom mt-auto">
                                    View Project
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default WorkSection;