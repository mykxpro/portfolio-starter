import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              [INSERT
              <br />
              <span>NAME]</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>[ENTER YOUR]</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">MAJOR</div>
              <div className="landing-h2-2">HERE</div>
            </h2>
            <h2>
              <div className="landing-h2-info">ENTER YOUR</div>
              <div className="landing-h2-info-1">MAJOR</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
