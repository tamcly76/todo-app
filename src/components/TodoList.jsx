import { TodoCard } from "./TodoCard";

export function TodoList(props) {
  const { todos, selectedTab }  = props

  const filteredTodos = selectedTab === "All" ? 
    todos : 
    selectedTab === "Completed" ?
        todos.filter(t => t.complete) :
        todos.filter(t => !t.complete);

  return (
    <>
        {filteredTodos.map((todo, todoIndex) => {
            const tempTodoIndex = todos.findIndex(val => val.input == todo.input)
            console.log(tempTodoIndex)
            // finding an index like this has it's limitations and in later courses we learn a more sophisticated way of doing it (the limitation is that the code might misbehave if you have two todos with the exact same text :) See if you can figure out why!)

            return (
                <TodoCard 
                    key={todoIndex}
                    todoIndex={tempTodoIndex}
                    todo={todo}
                    {...props} />
            )
        })}
    </>
  )
}