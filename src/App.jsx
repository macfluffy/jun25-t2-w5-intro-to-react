// Component Imports
import Header from "./components/Header";
import Footer from "./components/Footer";
//import Hello from "./components/Hello";
import {DevCard, Name} from "./components/DevCard";
import {useState} from "react";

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

  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");

  return (
    <>
      <Header name = "User" />
      {/* Form element: Adding a new Dev */}
        {
          <form 
            onSubmit = {(event) => {
              event.preventDefault();
              // Input validation on front-end: Required properties are needed to add a new role
              if (!newName.trim() || !newRole.trim()) return;

              // Define a new Dev element
              const newDev = {
                id: Date.now(),
                name: newName,
                role: newRole,
                seniority: "Junior",
                isMentor: false,
              };

              setDevList((prev) => [...prev, newDev]);
              // Add the new dev to the start of the list
              setDevList((prev) => [newDev, ...prev]);
              // Reset the name and role from the form
              setNewName("");
              setNewRole("");
          }}
        >
            <h2>Add a Dev</h2>
            <div>
              <label>
                Name: {" "}
                <input 
                  type = "text"
                  value = {newName}
                  onChange = {(event) => setNewName(event.target.value)}
                  placeholder = "Dev Name"
                />
              </label>
            </div>
            <div>
              <label>
                Role: {" "}
                <input 
                  type = "text"
                  value = {newRole}
                  onChange = {(event) => setNewRole(event.target.value)}
                  placeholder = "Dev Role"
                />
              </label>
            </div>
            <button type = "submit">Add Dev</button>
          </form>
        }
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