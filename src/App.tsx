import Header from "./components/Header";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import Arrow_right from "./components/ArrowRight";
import ProjectsSelect from "./components/ProjectsSelect";
import ContactAndLinks from "./components/ContactAndLinks";
import "yet-another-react-lightbox/styles.css";

function App() {
  return (
    <div className="w-full relative min-h-screen">
      <div
        className="fixed inset-0 bg-[url(/images/raster_2.png)] bg-cover opacity-20 bg-no-repeat pointer-events-none"
        aria-hidden="true"
      />
      
        <Header />
        <div className="flex flex-row flex flex-row pb-12 max-sm:flex-col mx-6 max-sm:mx-2 max-xmd:gap-4">
          <Stack />
          <Arrow_right />
          <Projects />
        </div>
        <ProjectsSelect />
        <ContactAndLinks />
      </div>
  
  );
}
export default App;