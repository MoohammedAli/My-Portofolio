import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import FadeInSection from "./FadeInSection";

const MOBILE_BREAKPOINT = 600;

// Re-evaluated on resize/rotation instead of once at page load.
function useIsHorizontal() {
  const [isHorizontal, setIsHorizontal] = React.useState(
    () => window.innerWidth < MOBILE_BREAKPOINT
  );
  React.useEffect(() => {
    const onResize = () =>
      setIsHorizontal(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isHorizontal;
}

function TabPanel(props) {
  const { children, value, index, isHorizontal, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={isHorizontal ? `full-width-tabpanel-${index}` : "vertical-tabpanel"}
      aria-labelledby={
        isHorizontal ? `full-width-tab-${index}` : `vertical-tab-${index}`
      }
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
  isHorizontal: PropTypes.bool
};

function a11yProps(index, isHorizontal) {
  if (isHorizontal) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`
    };
  }
  return {
    id: `vertical-tab-${index}`
  };
}

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    display: "flex",
    minHeight: 300
  },
  tabs: {
    borderRight: `1px solid ${theme.palette.divider}`
  }
}));

const JobList = () => {
  const classes = useStyles();
  const isHorizontal = useIsHorizontal();
  const [value, setValue] = React.useState(0);

  const experienceItems = {
    Freelance: {
      jobTitle: "Freelance Software Developer",
      hideCompany: true,
      duration: "JUL 2024 - PRESENT",
      desc: [
        "Developed and delivered a wide range of projects including dashboards, e-commerce platforms, and portfolio websites.",
        "Built food ordering pages and digital book platforms with full database integration for seamless content management.",
        "Created games using Python, applying object-oriented programming and logic design."
      ]
    },
    DEPI: {
      jobTitle: "MERN Stack Developer Intern @",
      duration: "JUN 2025 - PRESENT",
      desc: [
        "Contributing to real-world web applications using MongoDB, Express.js, React.js, and Node.js, with a focus on building scalable and user-friendly solutions.",
        "Collaborated with teams to deliver full-stack solutions, integrating front-end interfaces with back-end APIs.",
        "Improved project efficiency by writing clean, maintainable code and following Agile development practices."
      ]
    },
    "University of Tanta": {
      jobTitle: "Software Developer and Requirements Engineer @",
      duration: "SEPT 2023 - DEC 2023",
      desc: [
        "Authored a comprehensive software documentation for a Pharmacy Management System, covering requirements analysis, system design, architecture diagrams, use cases, and database schema.",
        " Produced detailed user manuals and technical specifications to ensure clarity for both developers and non-technical stakeholders.",
        "Applied software engineering best practices including UML modeling, data flow diagrams, and ER diagrams to enhance maintainability and scalability.",
        "Collaborated with a project team to align documentation with system features, ensuring consistency between implementation and technical references."
      ]
    },
    Creativo: {
      jobTitle: "Software Developer @",
      duration: "AUG 2023 - JAN 2024",
      desc: [
        "Developed web applications using Vue.js for front-end and Laravel (PHP) for back-end.",
        "Implemented RESTful APIs and optimized database queries to improve performance."
      ]
    },
    // TDSB: {
    //   jobTitle: "Software Engineer @",
    //   duration: "SEPT 2019 - DEC 2020",
    //   desc: [
    //     "Co-developed homework management software integrable with Google Classroom by utilizing the Python’s Flask micro-framework for the back-end API and Vue.js for the front-end UI, in order to translate business requirements into a functional full-stack application."
    //   ]
    // },
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className={classes.root}>
      <Tabs
        orientation={!isHorizontal ? "vertical" : null}
        variant={isHorizontal ? "fullWidth" : "scrollable"}
        value={value}
        onChange={handleChange}
        className={classes.tabs}
      >
        {Object.keys(experienceItems).map((key, i) => (
          <Tab
            key={key}
            label={isHorizontal ? `0${i + 1}.` : key}
            {...a11yProps(i, isHorizontal)}
          />
        ))}
      </Tabs>
      {Object.keys(experienceItems).map((key, i) => (
        <TabPanel key={key} value={value} index={i} isHorizontal={isHorizontal}>
          <span className="joblist-job-title">
            {experienceItems[key]["jobTitle"] + " "}
          </span>
          {!experienceItems[key].hideCompany && (
            <span className="joblist-job-company">{key}</span>
          )}
          <div className="joblist-duration">
            {experienceItems[key]["duration"]}
          </div>
          <ul className="job-description">
            {experienceItems[key]["desc"].map((descItem, i) => (
              <li key={i}>
                <FadeInSection delay={`${i + 1}00ms`}>{descItem}</FadeInSection>
              </li>
            ))}
          </ul>
        </TabPanel>
      ))}
    </div>
  );
};

export default JobList;
