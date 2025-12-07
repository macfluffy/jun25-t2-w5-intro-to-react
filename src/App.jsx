// Component Imports
import Header from "./components/Header";
import Footer from "./components/Footer";
import DevCard from "./components/DevCard";

// Let's say we have some info we got from the database
const developers = [
  {id: 1,  name: "Alice",  role: "Loves node, now learning React."},
  {id: 2,  name: "Bob",  role: "Express wizard! Exploring Front-end."},
  {id: 3,  name: "Charlie",  role: "Fullstack Learner, JS everywhere."}
];

// Main Website
function App() {
  return (
    <>
      <Header />
      <main>
        {
          developers.map((dev) => (
            <DevCard
              key = {dev.id}
              name = {dev.name}
              role = {dev.role}
            />
          ))
        }
      </main>
      <Footer />
    </>
  )
}

export default App
