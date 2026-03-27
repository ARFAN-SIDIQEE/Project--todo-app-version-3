import { useState } from "react";
import Css from "./AddTodo.module.css";
function AddToDo({ onNewItem }) {
  const [todoName, setTodoName] = useState();
  const [dueDate, setDueDate] = useState();

  const handleNameChange = (event) => {
    // console.log(event.target.value);
    setTodoName(event.target.value);
  };
  const handleDateChange = (event) => {
    // console.log(event.target.value);
    setDueDate(event.target.value);
  };
  const handleAddButtonClicked = () => {
    onNewItem(todoName, dueDate);
    todoName("");
    dueDate("");
  };
  return (
    <>
      <div className="container">
        <div className={`row ${Css.kgRow}`}>
          <div className="col-6">
            <input
              type="text"
              placeholder="enter todo here"
              value={todoName}
              onChange={handleNameChange}
            />
          </div>
          <div className="col-4">
            <input type="date" value={dueDate} onChange={handleDateChange} />
          </div>
          <div className="col-2">
            <button
              type="button"
              className={`btn btn-success ${Css.kgButton}`}
              // onClick={() => onNewItem(todoName, dueDate)}
              onClick={handleAddButtonClicked}
            >
              ADD
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default AddToDo;
