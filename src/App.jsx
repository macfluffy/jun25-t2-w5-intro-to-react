// Component Imports
import Header from "./components/Header";
import Footer from "./components/Footer";
//import Hello from "./components/Hello";
import {DevCard, Name} from "./components/DevCard";
import {useState} from "react";
import AddDevForm from "./components/AddDevForm";

// Let's say we have some info we got from the database
const developers = [
  {
    id: 1,  
    name: "Alice",  
    role: "Loves node, now learning React.", 
    senriority: "Senior",
    isMentor: true
  },
  {
    id: 2,  
    name: "Bob",  
    role: "Express wizard! Exploring Front-end.", 
    senriority: "Mid",
    isMentor: false
  },
  {
    id: 3,  
    name: "Charlie",  
    role: "Fullstack Learner, JS everywhere.", 
    senriority: "Junior",
    isMentor: false
  }
];

// Main Website
function App() {
  const [inputQuery, setInputQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [devList, setDevList] = useState(developers);

  const handleAddDev = (newDeveloper) => {
    setDevList((prev) => [...prev, newDeveloper]);
    // // Add the new dev to the start of the list
    // setDevList((prev) => [newDeveloper, ...prev]);
  };

  return (
    <>
      <Header name = "User" />
        {/* Form component: Adding a new Dev */}
        <AddDevForm onAddDev = {handleAddDev} />
        {/* Filtering using form element */}
        <form onSubmit = {(event) => {
              event.preventDefault();
              setActiveQuery(inputQuery);
              console.log("Search submitted: ", inputQuery);
            }
          }
        >
          <label>
            Search devs: {" "}
            <input 
              type = "text"
              value = {inputQuery}
              placeholder = "Type a name..."
              onChange = {(event) => setInputQuery(event.target.value)}
            />
          </label>
          <button type = "submit">Search</button>
        </form>
      
      <main>
        {
          devList
          .filter((dev) => dev.name.toLowerCase().includes(activeQuery.toLowerCase()))
          .map((dev) => (
            <DevCard
              key = {dev.id}
              name = {dev.name}
              role = {dev.role}
              seniority = {dev.senriority}
              isMentor = {dev.isMentor}
            />
          ))
        }
        {/* Implementing the props.children + props method <DevCard>
          <Name>Alice</Name>
          <p>Loves node, now learning React.</p>
          <small>Mid</small>
        </DevCard>
        <DevCard>
          <Name>Bob</Name>
          <p>Express wizard! Exploring Front-end</p>
          <small>Senior</small>
          <p>Here is a new badge</p>
        </DevCard>
        <DevCard>
          <Name>Charlie</Name>
          <p>Fullstack Learner, JS everywhere.</p>
          <small>Junior</small>
        </DevCard> */}
      </main>
      <Footer />
    </>
  )
}

export default App