import React, { useEffect, useRef, useState } from "react";
import "./CertificateSection.css";
import ser from "./images/ser.png";
import ser1 from "./images/ser1.png";
import ser2 from "./images/ser2.png";
import sertifikat from "./images/sertifikat.jpg";

const CertificateSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`certificate-section ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="certificate-wrapper">
          {/* Chap taraf: Matnlar va logotiplar */}
          <div className="certificate-content">
            <span className="certificate-subtitle">CREATEX CERTIFICATE</span>
            <h2 className="certificate-title">
              Your expertise will be confirmed
            </h2>
            <p className="certificate-description">
              We are accredited by international professional organizations and
              institutes:
            </p>

            <div className="certificate-logos">
              <div className="logo-item">
                <img src={ser} alt="Del Mar Strategy" />
              </div>
              <div className="logo-item">
                <img src={ser1} alt="Sentinal Consulting" />
              </div>
              <div className="logo-item">
                <img src={ser2} alt="National" />
              </div>
            </div>
          </div>

          {/* O'ng taraf: Sertifikat rasmi */}
          <div className="certificate-media">
            <div className="certificate-image-box">
              <img
                src={sertifikat}
                alt="Createx Certificate"
                className="certificate-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificateSection;