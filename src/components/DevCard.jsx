import styled from "styled-components";

const Card = styled.div`
    border: 1px solid #434343;
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1rem;
    background-color: #05667eff
`;

const Name = styled.h3`
    margin: 0 0 0.25rem 0;
    color: #b5c559ff;
    font-size: 1.1rem;
`;

// Using props method
function DevCard({name, role, seniority, isMentor}) {
  return (
    <Card>
      <Name>{name}</Name>
      <p>{role}</p>
      <small>{seniority}</small>
      {
        // Condition && <Something />
        isMentor && (
            <span style = {{margin: "0.5rem", color: "#67127cff"}}>
                Mentor
            </span>
        )
      }
    </Card>
  )
}

// Using the idea of props:children
// function DevCard({highlighted, children}) {
//   return (
//     <Card style = {{borderColor: highlighted ? '#ff0000ff' : '#363333ff'}}>
//       {children}
//     </Card>
//   )
// }

export {
    DevCard,
    Name
};