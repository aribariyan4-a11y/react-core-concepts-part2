import { useState } from "react"

export default
function Batsman(){
    const [runs, SetRuns] = useState(0);

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        SetRuns(updatedRuns);
    }
    const handleSix = () => {
        const updatedRuns = runs + 6;
        SetRuns(updatedRuns);
    }
    const handleFour = () => {
        const updatedRuns = runs + 4;
        SetRuns(updatedRuns);
    }
    return (
        <div>
            <h2>Player: Bnagladeshi Batsman</h2>
            <h1>Score: {runs} </h1>
            {
                runs > 50 && <p>Your Score: 50</p>
            }
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}