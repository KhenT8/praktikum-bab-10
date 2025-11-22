"use client";
import React from "react";
import Image from "next/image";

// Components
import CustomNavbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";
import StatsSection from "../components/StatsSection";
import TestimonialSection from "../components/TestimonialSection";
import BackToTop from "../components/BackToTop";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

export default function Home() {
  return (
    <div>
      <CustomNavbar />
      <main>
        <HeroSection />
        
        {/* Stats Section */}
        <StatsSection />

        <Container className="my-5 py-5" id="about">
          <Row className="my-4 align-items-center">
            <Col md={6} className="align-self-center mb-4">
              <h2 className="display-4 fw-bold text-gradient mb-3">About Our Company</h2>
              <h6 className="text-muted mb-3">Innovating Digital Experiences Since 2020</h6>
              <p className="lead mb-4">
                We are a passionate team of developers, designers, and digital strategists 
                dedicated to creating exceptional digital solutions. Our expertise spans 
                across modern web technologies, mobile applications, and user experience design.
              </p>
              <p className="mb-4">
                With over 50 successful projects delivered, we pride ourselves on delivering 
                high-quality, scalable solutions that drive business growth and enhance user engagement.
              </p>
              <Button variant="primary" className="btn-custom">Learn More About Us</Button>
            </Col>
            <Col md={6}>
              <div className="position-relative">
                <Image 
                  src="/images/about.jpg" 
                  alt="About Our Team" 
                  width={600}
                  height={500}
                  className="rounded-3 shadow"
                  style={{objectFit: 'cover'}}
                />
                <div className="position-absolute bottom-0 start-0 bg-primary text-white p-3 rounded-end">
                  <strong>50+ Projects</strong> | <strong>100% Client Satisfaction</strong>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <section className="bg-dark">
          <WorkSection />
        </section>

        <ServiceSection />

        {/* Testimonials Section */}
        <TestimonialSection />

        <ContactSection />
        <Footer />
        
        {/* Back to Top Button */}
        <BackToTop />
      </main>
    </div>
  );
}