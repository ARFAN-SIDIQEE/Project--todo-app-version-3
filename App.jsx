import "./App.css";
import AppName from "./component/AppName";
import AddToDo from "./component/AddTodo";
import TodoItems from "./component/TodoItemses";
import WelcomeMessage from "./component/WelcomeMessage";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
function App() {
  // const todoitem = [
  //   {
  //     name: "Buy Mlik",
  //     dueDate: "14/2/2026",
  //   },
  //   {
  //     name: "Goto College",
  //     dueDate: "15/2/2002",
  //   },
  // ];
  const [todoItems, setTodoItems] = useState([]);
  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added :${itemName} Date :${itemDueDate}`);

    const newTodoItems = [
      ...todoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setTodoItems(newTodoItems);
  };
  const handleDeleteItem = (todoItemName) => {
    const newTodoItem = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItems(newTodoItem);
    console.log(`Item Delete :${todoItemName}`);
  };
  return (
    <>
      <center className="todo-caintainer">
        <AppName />
        <AddToDo onNewItem={handleNewItem} />
        {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
        <TodoItems
          todoitems={todoItems}
          onDeleteClick={handleDeleteItem}
        ></TodoItems>
      </center>
    </>
  );
}

export default App;
