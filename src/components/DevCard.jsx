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

function DevCard() {
  const name = "React Devs";
  return (
    <Card>
      <Name>{name}</Name>
      <p>Loves Node, is now learning React.</p>
    </Card>
  )
}

export default DevCard;