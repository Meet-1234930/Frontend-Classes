import{useState} from 'react'
export default function Counter(){
    const [count,setCount]=useState(0);

    function handleIncrement(){
        if(count==0){
            alert("Cant decrese now");
            return;
        }
        console.log(count);
    }
    function handledecrement(){
        setCount(count=>count-1);
        console.log(count);
    }
    return(
        <>
        <h1> Counter App</h1>
        <h3>Count={count}</h3>
        <button onClick={handleIncrement}> + </button>
        <button onClick={handledecrement}> - </button>
        </>
    );
}