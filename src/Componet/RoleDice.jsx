import styled from "styled-components";
import {useState} from "react";
const RoleDice = ({rollDice, currentDice}) => {
  
  
  return (
    <DiceContainer>
      <div className="dice" onClick={() =>rollDice()}>
        <img src = {`/Images/Dice/dice_${currentDice}.png`} alt="dice_1" />
      </div>
      <p> Click on Dice to roll</p>
    </DiceContainer>
  );
};


export default RoleDice;


const DiceContainer=styled.div`
margin-top:48px;
display:flex;
flex-direction:column;
align-items:center;

.dice{
  cursor: pointer;
  width: 60px;
  align-items:center;
}
`;