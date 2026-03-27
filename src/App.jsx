import { Navbar } from "@/layout/Navbar";
import { Her } from "@/sections/Her";
import { About } from "@/sections/About";
import { Certificates } from "@/sections/Certificates";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Her />
        <About />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
