import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/your-handle/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn - /in/your-handle
              </a>
            </p>
            <p>
              <a href="mailto:your.email@example.com" data-cursor="disable">
                Email - your.email@example.com
              </a>
            </p>
            <h4>Education</h4>
            <p>
              [Degree], [University] - [Start or Completion Year]
            </p>
            <p>
              Specialization: [Your specialization]
            </p>
            <p>
              Major: [Your major] - Focus: [Your focus area]
            </p>
            <p>
              [Degree], [University] - [Timeline]
            </p>
            <p>
              [Degree], [University] - [Timeline]
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.linkedin.com/in/your-handle/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:your.email@example.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Portfolio <br /> by <span>[Your Name]</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
