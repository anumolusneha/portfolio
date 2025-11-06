import React from "react";
import Hero from "../sections/Hero";
import ProfileCard from "../components/ProfileCard";
import Skills from "../sections/skills";
import Projects from "../sections/Projects";
import Contact from "../sections/contact"; 

const Home = () => {
  return (
    <>
      <Hero />
      <ProfileCard />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
};

export default Home;
