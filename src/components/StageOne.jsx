import { Alert, Button, Form } from "react-bootstrap"
import { useContext, useRef, useState } from "react"
import { MyContext } from "./context/MyProvider"

const StageOne = () => {
    const textInput = useRef()
    const context = useContext(MyContext)
    const [error, setError] = useState([false, ""])
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent from reloading the page
        const value = textInput.current.value
        const validate = validateInput(value)
        if (validate) {
            context.addPlayer(value)
            textInput.current.value = "";
        }
    }
    const validateInput = (value) => {
        if (value === "") {
            setError([true, "Sorry, enter name to add Player"])
            return false
        }
        if (value.length <= 2) {
            setError([true, "Sorry you need three characters"])
            return false
        }
        return true
    }


    return <>
        <form className="mt-4" onSubmit={handleSubmit}>
            <Form.Group>
                <Form.Control type="text" placeholder="Add Player Name" name="player"
                    ref={textInput} />

            </Form.Group>

            {error[0] ? <Alert>{error[1]}</Alert> : null}
            <Button className="miami" variant="primary" type="submit">
                Add Player
            </Button>
            {context.players && context.players.length > 0 ? (
                <>
                    <hr />
                    <div>
                        <ul className="list-group">
                            {context.players.map((player, idx) => (
                                <li key={idx}
                                    className="list-group-item d-flex
                            justify-content-between align-item-center
                            list-group-item-action">
                                    {player}
                                    <span className="badge badge-danger" onClick={() =>
                                        context.removePlayer(idx)}>X</span>
                                </li>
                            ))}

                        </ul>
                    </div>
                    <div className="action_button" onClick={()=>context.next()}>NEXT</div>
                </>
            ) : null}
        </form>
    </>
}
export default StageOne