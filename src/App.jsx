import Header from "./components/Header/Header";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Approach from "./components/Approach/Approach";
import Office from "./components/Office/Office";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Services />
      <Approach />
      <Office />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
