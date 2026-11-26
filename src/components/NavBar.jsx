import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import EmailRoundedIcon from "@material-ui/icons/EmailRounded";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import GitHubIcon from "@material-ui/icons/GitHub";
import InstagramIcon from "@material-ui/icons/Instagram";
import "../styles/NavBar.css";

const NavBar = () => (
  <Navbar fixed="top">
    <Container>
      <Navbar.Brand href="#">Mohammed Ali</Navbar.Brand>
      <Nav className="mr-auto">
        <Nav.Link href="#intro">Home</Nav.Link>
        <Nav.Link href="#about">About</Nav.Link>
        <Nav.Link href="#experience">Experience</Nav.Link>
        <Nav.Link href="#projects">Projects</Nav.Link>
      </Nav>
      <Nav className="ml-auto">
        <Nav.Link href="mailto:mohammed.ghazy1235@gmail.com" aria-label="Email">
          <EmailRoundedIcon style={{ fontSize: 20 }} />
        </Nav.Link>
        <Nav.Link
          href="https://github.com/MoohammedAli"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon style={{ fontSize: 19 }} />
        </Nav.Link>
        <Nav.Link
          href="https://www.linkedin.com/in/mohammeddali/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon style={{ fontSize: 21 }} />
        </Nav.Link>
        <Nav.Link
          href="https://www.instagram.com/mohammeddddd__/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <InstagramIcon style={{ fontSize: 20 }} />
        </Nav.Link>
      </Nav>
    </Container>
  </Navbar>
);

export default NavBar;
