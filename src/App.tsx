import Hero from "./components/Hero";
import { data } from "./data";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  return (
    <div>
      <Hero
        name={data.name}
        role={data.role}
        bio={data.bio}
        avatar={data.avatar}
      ></Hero>

      <Skills skills={data.skills}></Skills>

      <Projects projects={data.projects}></Projects>
    </div>
  );
}
