import TodoContainer from "./components/TodoContainer";

function App() {
    return (
        <>
        <h1 style={{textAlign: "center"}}>TODO LIST</h1>
        <div style={{width: "50%", margin: "auto", padding: "10px", border: "solid", height: "70vh"}}>
            <div style={{display: "flex"}}>
                <input 
                    type="text" 
                    placeholder="write a new task..." 
                    style={{height: "30px", width: "100%", marginRight: "5px"}}
                />
                <button>Add</button>
            </div>
            <TodoContainer />
        </div>
        </>
    )
}

export default App;