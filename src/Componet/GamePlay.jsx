import styled from "styled-components";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RoleDice from "./RoleDice";
import { useState } from "react";
import { Button } from "../styled/Button";
import { OutLineButton } from "../styled/Button";
import Rules from "./Rules";
const GamePlay = () => {
  const [score, setScore] = useState(0);
     const  [selectedNumber, setSelectedNumber] = useState();
  const[currentDice, setcurrentDice] = useState(1);
  const[error,setError] = useState("");
  const[showRules,setshowRules]= useState(false);

  const generateRandomNumber= (min,max) => {
    console.log(Math.floor(Math.random() * (max - min )) + min);
    return Math.floor(Math.random() * (max - min )) + min;

  };

  const rollDice = () => {
    if(!selectedNumber){
      setError("You have not selected any number");
      return;
    }

    const randomNumber = generateRandomNumber(1,7);
    setcurrentDice((prev) => randomNumber);

    if(selectedNumber === randomNumber){
      setScore((prev) => prev + randomNumber);
    }else{
      setScore((prev) => prev - 2);
    }
    setSelectedNumber(undefined);
  };
  const resetScore = () => {
    setScore(0);
  };
   
  return (
    <MainContainer>
      <div className="top_section">
      <TotalScore  score={score}/>
      <NumberSelector  
      error={error}
      setError={setError}
      selectedNumber={selectedNumber}
      setSelectedNumber={setSelectedNumber}
      />
      </div>
      <RoleDice  rollDice={rollDice}
       currentDice={currentDice}/> 
       <div className="btns">
        <OutLineButton   onClick={resetScore}>Reset</OutLineButton>
        <Button  onClick={() => setshowRules((prev)=>!prev)}>
          {showRules ? "Hide" : "show "}Rules</Button>
        </div>
        {showRules && <Rules/>}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`


 
.top_section{
  display:flex;
  justify-content: space-between;
  align-items: end;
 }
 .btns{
  margin-top:40px;
  gap:10px;
  display:flex;
  flex-direction: column;
  justify-content:center;
  align-items:center;
  gap:10px;
 }
`;