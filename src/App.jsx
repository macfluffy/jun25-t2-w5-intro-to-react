// Component Imports
import Header from "./components/Header";
import Footer from "./components/Footer";
import DevCard from "./components/DevCard";

// Main Website
function App() {
  return (
    <>
      <Header />
      <main>
        <DevCard />
        <DevCard />
      </main>
      <Footer />
    </>
  )
}

export default App
