import styled from "styled-components";

const NumberSelector = ({ error,setError,selectedNumber, setSelectedNumber }) => {
    const arrNumbers = [1, 2, 3, 4, 5, 6];


    const NumberSelectorHandler=(value)=>{
        setSelectedNumber(value);
        setError("");
    }
 
    console.log(selectedNumber);
  return (
    <NumberSelectorContainer>
    {error && <p className="error">{error}</p>}
    <div className="flex">
        {arrNumbers.map((value, i) => (
            <Box 
            isSelected={value === selectedNumber}
            key={i} onClick={() => NumberSelectorHandler(value)} >
                {value}
            </Box>
        ))}
    </div>
    <p>Select Number</p>
    </NumberSelectorContainer>
  );
};

export default NumberSelector;

const NumberSelectorContainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;
margin-right: 130px;
.flex{
    display: flex;
    gap: 24px;
}
p{
    font-size: 24px;
    font-weight: 700px;
}
.error{
    color: red;
}
`;

const Box = styled.div`
height: 72px;
width: 72px;
border: 1px solid #000;
display:grid;
place-items: center;
font-size: 24px;
font-weight: 700;
background-color: ${(props) => (props.isSelected ? "#000" : "#fff")};
color: ${(props) => (props.isSelected ? "#fff" : "#000")};
`;