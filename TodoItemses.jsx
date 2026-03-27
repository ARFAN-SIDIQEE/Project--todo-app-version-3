import styles from "./TodoItemses.module.css";
import TodoItem from "./TodoItem";
const TodoItems = ({ todoitems, onDeleteClick }) => {
  return (
    <>
      <div className={styles.itemsContainer}>
        {todoitems.map((item, index) => (
          <TodoItem
            key={index}
            todoName={item.name}
            dueDate={item.dueDate}
            onDeleteClick={onDeleteClick}
          ></TodoItem>
        ))}
      </div>
    </>
  );
};
export default TodoItems;
