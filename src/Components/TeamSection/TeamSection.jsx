import React, { useEffect, useRef, useState } from "react";
import "./TeamSection.css";
import person1 from "./images/person1.png";
import person2 from "./images/person2.png";
import person3 from "./images/person3.png";
import person4 from "./images/person4.png";
import person5 from "./images/person5.png";
import person6 from "./images/person6.png";

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Dianne Russell",
    role: "Founder and CEO",
    image: person1,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 2,
    name: "Jerome Bell",
    role: "Founder and Program Director",
    image: person2,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 3,
    name: "Kristin Watson",
    role: "Marketer, Curator of Marketing Course",
    image: person3,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 4,
    name: "Marvin McKinney",
    role: "PM, Curator of Management Course",
    image: person4,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 5,
    name: "Leslie Alexander",
    role: "Curator of HR & Recruiting Course",
    image: person5,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 6,
    name: "Courtney Henry",
    role: "Curator of Design Course",
    image: person6,
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
];

const TeamSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 576) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 992) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const maxIndex = Math.max(0, TEAM_MEMBERS.length - visibleCount);

  useEffect(() => {
    if (startIndex > maxIndex) {
      setStartIndex(maxIndex);
    }
  }, [maxIndex, startIndex]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const displayedMembers = TEAM_MEMBERS.slice(
    startIndex,
    startIndex + visibleCount
  );

  return (
    <section
      ref={sectionRef}
      className={`team ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="team-container">
          {/* Yuqori sarlavha va strelkalar */}
          <div className="team-header">
            <div className="team-headings">
              <span className="team-subtitle">BEST TUTORS ARE ALL HERE</span>
              <h2 className="team-title">Meet our team</h2>
            </div>

            <div className="team-controls" aria-label="Team slider navigation">
              <button
                type="button"
                className="team-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous team members"
              >
                <svg
                  width="18"
                  height="12"
                  viewBox="0 0 18 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.70711 0.292893C5.31658 -0.0976311 4.68342 -0.0976311 4.29289 0.292893L0.292893 4.29289C-0.0976311 4.68342 -0.0976311 5.31658 0.292893 5.70711L4.29289 9.70711C4.68342 10.0976 5.31658 10.0976 5.70711 9.70711C6.09763 9.31658 6.09763 8.68342 5.70711 8.29289L3.41421 6H17C17.5523 6 18 5.55228 18 5C18 4.44772 17.5523 4 17 4H3.41421L5.70711 1.70711C6.09763 1.31658 6.09763 0.683417 5.70711 0.292893Z"
                    fill="currentColor"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="team-arrow-btn team-arrow-btn--primary"
                onClick={handleNext}
                aria-label="Next team members"
              >
                <svg
                  width="18"
                  height="12"
                  viewBox="0 0 18 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.2929 0.292893C12.6834 -0.0976311 13.3166 -0.0976311 13.7071 0.292893L17.7071 4.29289C18.0976 4.68342 18.0976 5.31658 17.7071 5.70711L13.7071 9.70711C13.3166 10.0976 12.6834 10.0976 12.2929 9.70711C11.9024 9.31658 11.9024 8.68342 12.2929 8.29289L14.5858 6H1C0.447715 6 0 5.55228 0 5C0 4.44772 0.447715 4 1 4H14.5858L12.2929 1.70711C11.9024 1.31658 11.9024 0.683417 12.2929 0.292893Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Kartochkalar qatori */}
          <div className="team-grid" key={`${startIndex}-${visibleCount}`}>
            {displayedMembers.map((member, index) => (
              <article
                key={member.id}
                className="team-card"
                style={{ "--card-delay": `${index * 0.09}s` }}
              >
                <div className="team-card__photo-box">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-card__img"
                  />

                  <div className="team-card__overlay">
                    <div className="team-card__socials">
                      <a
                        href={member.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={`${member.name} Facebook`}
                      >
                        <svg
                          width="10"
                          height="18"
                          viewBox="0 0 10 18"
                          fill="currentColor"
                        >
                          <path d="M6.66667 17.5V9.83333H9.23333L9.61667 6.84167H6.66667V4.93333C6.66667 4.06667 6.90833 3.475 8.14167 3.475H9.71667V0.808333C9.44167 0.775 8.5 0.691667 7.40833 0.691667C5.13333 0.691667 3.575 2.08333 3.575 4.63333V6.84167H1V9.83333H3.575V17.5H6.66667Z" />
                        </svg>
                      </a>

                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={`${member.name} Instagram`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <rect x="2" y="2" width="14" height="14" rx="4" />
                          <circle cx="9" cy="9" r="3.2" />
                          <circle
                            cx="12.8"
                            cy="5.2"
                            r="0.9"
                            fill="currentColor"
                            stroke="none"
                          />
                        </svg>
                      </a>

                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <svg
                          width="18"
                          height="17"
                          viewBox="0 0 18 17"
                          fill="currentColor"
                        >
                          <path d="M4.22222 2.11111C4.22222 3.27739 3.27739 4.22222 2.11111 4.22222C0.944834 4.22222 0 3.27739 0 2.11111C0 0.944834 0.944834 0 2.11111 0C3.27739 0 4.22222 0.944834 4.22222 2.11111ZM0.333333 5.77778H3.88889V17H0.333333V5.77778ZM6.22222 5.77778H9.62222V7.31111H9.66667C10.1444 6.4 11.3111 5.44444 13.0667 5.44444C16.7111 5.44444 17.3889 7.84444 17.3889 10.9667V17H13.8333V11.6778C13.8333 10.4111 13.8111 8.77778 12.0667 8.77778C10.3 8.77778 10.0333 10.1556 10.0333 11.5889V17H6.47778L6.22222 5.77778Z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="team-card__info">
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;