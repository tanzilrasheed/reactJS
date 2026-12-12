import TodoItem from "./TodoItem";

function TodoContainer() {
    const tasks = ["do exercise", "don't do exercise", "kuch aur bhi", "anakima take bath"]
    return (
        <>
        <ul>
            {tasks.map(function(task) {
                return <TodoItem task={task} />
            })}
        </ul>
        </>
    )
}

export default TodoContainer;