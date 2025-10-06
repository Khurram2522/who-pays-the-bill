import { createContext, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const MyContext = createContext();

const MyProvider = (props) => {
    const [stage, setStage] = useState(1);
    const [players, setPlayers] = useState([]);
    const [result, setResult] = useState("");

    const addPlayerHandler = (name) => {
        setPlayers((prevState) => ([
            ...prevState,
            name
        ]))
    }

    const removePlayerHandler = (idx) => {
        let newArray = [...players]
        newArray.splice(idx, 1)
        setPlayers(newArray)
    }
    const nextHandler = () => {
        if (players.length < 2) {
            toast.error("You need more than one Player", {
                position: "top-left",
                autoClose: 5000,
            })
        }else{
            setStage(2)
            generateLosser()
        }
    }
    const generateLosser=()=>{
        let result= players[Math.floor(Math.random()*players.length)]
        setResult(result)
    }
    const resetGameHandler=()=>{
        setStage(1)
        setPlayers([])
        setResult("")
    }
    return (
        <>
        
        <MyContext.Provider
                value={{
                    stage,
                    players,
                    result,
                    addPlayer: addPlayerHandler,
                    removePlayer: removePlayerHandler,
                    next: nextHandler,
                    generateLosser: generateLosser,
                    resetGame:resetGameHandler
                }}
            >
                {props.children}
            </MyContext.Provider>
            <ToastContainer />
        </>
    )
}

export { MyContext, MyProvider}