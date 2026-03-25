import styled from "styled-components";


const Rules = () => {
  return (
    <RulesContainer>
      <h2>How to play Dice Game</h2>
      <div className="text">
        <p>Select Any Number</p>
        <p>Click on any Number</p>
        <p>after click on dice if Selected number is equal to dice number
          you will get some point as dice{" "}
        </p>
        <p> if you get wrong guess than 2 point will be deducted</p>
      </div>
    </RulesContainer>
  )
}

export default Rules;

const RulesContainer= styled.div`
max-width:800;
margin:0 auto;
border-radius:10px;
background-color:lightgrey;
padding: 20px;

h2{
  font-size:24px;
}
.text{
  margin-top:24px;
}
  
`;