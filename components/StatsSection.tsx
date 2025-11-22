"use client"
import { Container, Row, Col } from 'react-bootstrap';
import { useState, useEffect, useRef } from 'react';

interface StatItem {
    number: number;
    label: string;
    suffix?: string;
}

export default function StatsSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    const stats: StatItem[] = [
        { number: 50, label: 'Projects Completed', suffix: '+' },
        { number: 100, label: 'Happy Clients', suffix: '%' },
        { number: 24, label: 'Team Members', suffix: '+' },
        { number: 3, label: 'Years Experience', suffix: '+' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const Counter = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
        const [count, setCount] = useState(0);

        useEffect(() => {
            if (isVisible) {
                const duration = 2000;
                const steps = 60;
                const increment = target / steps;
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        setCount(target);
                        clearInterval(timer);
                    } else {
                        setCount(Math.floor(current));
                    }
                }, duration / steps);

                return () => clearInterval(timer);
            }
        }, [isVisible, target]);

        return <span className="counter-number">{count}{suffix}</span>;
    };

    return (
        <section ref={sectionRef} className="py-5 bg-light">
            <Container>
                <Row className="text-center">
                    {stats.map((stat, index) => (
                        <Col md={3} key={index} className="mb-4">
                            <div className="p-4">
                                <h2 className="display-4 fw-bold text-gradient mb-2">
                                    <Counter target={stat.number} suffix={stat.suffix} />
                                </h2>
                                <p className="h5 text-muted">{stat.label}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}