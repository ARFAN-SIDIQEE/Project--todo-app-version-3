import Css from "./TodoItem.module.css";
function TodoItem({ todoName, dueDate, onDeleteClick }) {
  // let todoName = "Buy Mlik";
  // let todoDate = "12/23/2026";
  return (
    <>
      <div className="container">
        <div className={`row ${Css.kgRow}`}>
          <div className="col-6">{todoName}</div>
          <div className="col-4">{dueDate}</div>
          <div className="col-2">
            <button
              type="button"
              className={`btn btn-danger  ${Css.kgButton}`}
              onClick={() => onDeleteClick(todoName)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default TodoItem;
