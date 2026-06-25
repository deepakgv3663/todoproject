import { useState, useEffect, useRef } from "react";

export default function Todo({
    tasks = [],
    editTask,
    onAdd = () => { },
    onDelete = () => { },
    onEdit = () => { },
    onComplete = () => { },
}) {
    const [text, setText] = useState("");
    const [dateTime, setDateTime] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        if (editTask) {
            setText(editTask.text);
            setDateTime(editTask.dateTime || "");
            inputRef.current.focus();
        } else {
            setText("");
            setDateTime("");
        }
    }, [editTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        if (editTask) {
            onEdit({ ...editTask, text, dateTime });
        } else {
            onAdd(text, dateTime);
        }

        setText("");
        setDateTime("");
    };

    return (
        <div className="todo-wrapper">
            <form className="todo-form" onSubmit={handleSubmit}>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Add a task..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <input
                    type="datetime-local"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                />

                <button type="submit">
                    {editTask ? "Update Task" : "Add Task"}
                </button>
            </form>

            <div className="task-list">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className={`task-card ${task.completed ? "completed" : ""}`}
                    >
                        <div className="task-left">
                            <div>
                                <h4>{task.text}</h4>
                                {task.dateTime && (
                                    <p>{new Date(task.dateTime).toLocaleString()}</p>
                                )}
                            </div>
                        </div>
                        <div className="task-actions">

                            <button
                                type="button"
                                className="complete-btn"
                                style={{
                                    background: task.completed ? "#95a5a6" : "#2ecc71",
                                    color: "white"
                                }}
                                onClick={() => onComplete(task)}
                            >
                                {task.completed ? "Undo" : "Complete"}
                            </button>
                            <button
                                type="button"
                                className="edit-btn"
                                disabled={task.completed}
                                style={{
                                    opacity: task.completed ? "0.5" : "1",
                                    cursor: task.completed ? "not-allowed" : "pointer",
                                    background: task.completed ? "#bdc3c7" : "#3498db"
                                }}
                                onClick={() => onEdit(task)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                className="delete-btn"
                                onClick={() => onDelete(task.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="todo-footer">
                {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
            </div>
        </div>
    );
}