function TodoItem({ task }) {
    return (
        <>
        <li style={{listStyleType: "none"}}>
            <input type="checkbox" />
            {task}
            <button>Delete</button>
            <button>Edit</button>
        </li>
        </>
    )
}

export default TodoItem