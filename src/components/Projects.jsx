import React from "react";
import "../styles/Projects.css";
import FolderOpenRoundedIcon from "@material-ui/icons/FolderOpenRounded";
import FadeInSection from "./FadeInSection";
import Carousel from "react-bootstrap/Carousel";
import ExternalLinks from "./ExternalLinks";

class Projects extends React.Component {
  render() {
    const spotlightProjects = {
      "Dashboard": {
        title: "Dashboard",
        desc:
          "A dynamic web-based dashboard using PHP and MySQL to manage and visualize data effectively. The system allowed administrators to monitor key metrics, manage users, and update records in real-time through an intuitive interface.",
        techStack: "PHP, mySql, Bootstrap",
        link: "https://github.com/MoohammedAli/Shopping-Store-DashBoard",
        image: "/assets/dashBoard.png"
      },
    };

    const projectKeys = Object.keys(spotlightProjects);
    const multiple = projectKeys.length > 1;

    return (
      <div id="projects">
        <div className="section-header ">
          <span className="section-title">/ pet projects</span>
        </div>
        <Carousel controls={multiple} indicators={multiple}>
          {projectKeys.map(key => (
            <Carousel.Item key={key}>
              <img
                className="d-block w-100"
                src={spotlightProjects[key]["image"]}
                alt={key}
              />
              <div className="caption-bg">
                <Carousel.Caption>
                  <h3>{spotlightProjects[key]["title"]}</h3>
                  <p>{spotlightProjects[key]["desc"]}</p>
                  <p className="techStack">
                    {spotlightProjects[key]["techStack"]}
                  </p>
                  <ExternalLinks
                    githubLink={spotlightProjects[key]["link"]}
                    openLink={spotlightProjects[key]["open"]}
                  ></ExternalLinks>
                </Carousel.Caption>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
        {/* The carousel is hidden on small screens; show cards there instead. */}
        <ul className="projects-grid projects-mobile">
          {projectKeys.map((key, i) => (
            <li key={key}>
              <FadeInSection delay={`${i + 1}00ms`}>
                <div className="projects-card">
                  <div className="card-header">
                    <div className="folder-icon">
                      <FolderOpenRoundedIcon
                        style={{ fontSize: 35 }}
                      ></FolderOpenRoundedIcon>
                    </div>
                    <ExternalLinks
                      githubLink={spotlightProjects[key]["link"]}
                      openLink={spotlightProjects[key]["open"]}
                    ></ExternalLinks>
                  </div>
                  <div className="card-title">
                    {spotlightProjects[key]["title"]}
                  </div>
                  <div className="card-desc">
                    {spotlightProjects[key]["desc"]}
                  </div>
                  <div className="card-tech">
                    {spotlightProjects[key]["techStack"]}
                  </div>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Projects;
