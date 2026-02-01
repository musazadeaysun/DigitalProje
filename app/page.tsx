import AboutPage from "./pages/about/page";
import ContactUs from "./pages/contact/page";
import IntroPage from "./pages/intro/intro";
import MissionPage from "./pages/mission/page";
import ProjectsPage from "./pages/projects/page";

export default function Home() {
  return (
    <div className="md:mx-63 mx-10 ">
      <IntroPage/>
      <AboutPage/>
      <MissionPage/>
      <ProjectsPage/>
      <ContactUs/>
    </div>
  );
}
