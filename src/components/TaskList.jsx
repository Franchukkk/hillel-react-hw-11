import PropTypes from "prop-types";
import { Alert } from "react-bootstrap";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onToggle }) {
    if (tasks.length === 0) {
        return <Alert variant="info">список порожній</Alert>;
    }

    return (
        <div className="d-flex flex-column gap-3">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </div>
    );
}

TaskList.propTypes = {
    tasks: PropTypes.array.isRequired,
    onDelete: PropTypes.func.isRequired,
    onToggle: PropTypes.func.isRequired,
};
