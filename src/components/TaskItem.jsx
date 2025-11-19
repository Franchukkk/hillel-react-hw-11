import PropTypes from "prop-types";
import { Card, Button, Form } from "react-bootstrap";

export default function TaskItem({ task, onDelete, onToggle }) {
    return (
        <Card>
            <Card.Body>
                <div className="d-flex align-items-start justify-content-between">
                    <div>
                        <Form.Check
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => onToggle(task.id)}
                            label={
                                <strong
                                    style={{
                                        textDecoration: task.completed ? "line-through" : "none",
                                    }}
                                >
                                    {task.title}
                                </strong>
                            }
                        />

                        {task.body && (
                            <Card.Text
                                className="mt-2"
                                style={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                }}
                            >
                                {task.body}
                            </Card.Text>
                        )}
                    </div>

                    <Button
                        variant="danger"
                        size="sm"
                        onClick={() => onDelete(task.id)}
                    >
                        видалити
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

TaskItem.propTypes = {
    task: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        body: PropTypes.string,
        completed: PropTypes.bool.isRequired,
    }),
    onDelete: PropTypes.func.isRequired,
    onToggle: PropTypes.func.isRequired,
};
