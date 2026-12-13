import { useState } from "react";
import "./experience.css";
import { useEffect, useRef } from "react";
export default function Experience() {
  //---------------------------DECLARATIONS---------------------------------
  const [active, setActive] = useState("isb");
  const [visible, setVisible] = useState(false);
  const expRef = useRef(null);
  const experiences = {
   
    dt: {
      company: "Debyez Technologies",
      positon: "AI R&D Intern",
      time: "May 2026 - July 2026",
      desc: "Worked on enterprise agentic AI architecture and domain-specific language model research, contributing to system design, memory management, structured data generation and grammar-aware fine-tuning methodologies. Proposed a GrammarT5-inspired methodology for learning XML hierarchy and constraints directly from XSD-derived typed grammar graphs. Developed a Python-based prototype for schema parsing, grammar graph construction and automated generation of structured fine-tuning datasets."
    },
     isb: {
      company: "Infosys SpringBoard",
      positon: "Python development intern",
      time: "September 2025 - November 2025",
      desc: 'Engineered "ShopThrone," a full-stack price comparison engine using Python for real-time scraping and React for UI. Integrated a Vision Transformer (ViT) model to enable AI-powered image search with 90% accuracy. Optimized data pipelines to boost retrieval speed by 40% and built analytics dashboards for scalability.',
    }
   
  };
  //-----------------------FUNCTIONS----------------------------------------
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (expRef.current) observer.observe(expRef.current);
    return () => observer.disconnect();
  }, []);

  const changeActive = (company) => {
    setActive(company);
  };
 //----------------------COMPONENT DESIGN--------------------------------------
  return (
    <div
      id="experience"
      ref={expRef}
      className={`experiencess ${visible ? "visible" : ""}`}
    >
      <div className="exp-container">
        <div className="myexp">
          <h1>Experience</h1>
        </div>
        {/*===================LIST OF COMPANIES=============================*/}
        <div className="companies">
          {Object.keys(experiences).map((key) => (
            <span
              key={key}
              onClick={() => changeActive(key)}
              className={`company ${active == key ? "active" : ""}`}
            >
              {experiences[key].company}
            </span>
          ))}
        </div>
        {/*===========================DESCRIPTION=============================*/}
        <div className="description">
          <span className="title">
            {experiences[active].company} - {experiences[active].positon}
          </span>
          <br />

          <span className="time">{experiences[active].time}</span>
          <br />
          <span className="desc">{experiences[active].desc}</span>
          <br />
        </div>
      </div>
      {/*===========================DIVIDOR=============================*/}
      <div className="dividor"></div>
    </div>
  );
}
