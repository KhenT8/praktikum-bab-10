"use client"
import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
    buttonText?: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Innovative Digital Solutions",
            subtitle: "We create cutting-edge digital experiences that drive your business forward with modern technology and creative design.",
            imageUrl: "/images/banner_01.JPG",
            buttonText: "Get Started"
        },
        {
            title: "Web & Mobile Development",
            subtitle: "Professional web and mobile applications built with the latest technologies for optimal performance and user experience.",
            imageUrl: "/images/banner_02.JPG",
            buttonText: "Our Projects"
        },
        {
            title: "24/7 Support & Maintenance",
            subtitle: "Round-the-clock technical support and maintenance services to keep your digital presence running smoothly.",
            imageUrl: "/images/banner_03.jpg",
            buttonText: "Contact Us"
        },
    ]

    return (
        <Carousel fade interval={4000} controls indicators>
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        className="hero-overlay d-flex align-items-center"
                        style={{
                            backgroundImage:`linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "80vh",
                        }}>
                        <div className="container text-white text-center fade-in-up">
                            <h1 className="hero-title display-3 fw-bold mb-4">{slide.title}</h1>
                            <p className="lead fs-4 mb-4 mx-auto" style={{maxWidth: '600px'}}>{slide.subtitle}</p>
                            {slide.buttonText && (
                                <Button className="btn-custom btn-lg mt-3">
                                    {slide.buttonText}
                                </Button>
                            )}
                        </div>
                    </div>
                </Carousel.Item>
            ))
            }
        </Carousel>
    )
}

export default HeroSection;