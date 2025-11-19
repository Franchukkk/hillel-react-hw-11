import { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

export default function App() {
    const [tasks, setTasks] = useState([]);

    const addTask = (task) => {
        setTasks([
            ...tasks,
            {
                id: Date.now(),
                title: task.title,
                body: task.body,
                completed: false,
            },
        ]);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    const toggleCompleted = (id) => {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const clearAll = () => {
        setTasks([]);
    };

    return (
        <Container className="py-4">
            <Row>
                <Col md={4}>
                    <AddTaskForm onAdd={addTask} />
                    <Button variant="danger" className="mt-3" onClick={clearAll}>
                        очистити
                    </Button>
                </Col>

                <Col md={8}>
                    <TaskList
                        tasks={tasks}
                        onDelete={deleteTask}
                        onToggle={toggleCompleted}
                    />
                </Col>
            </Row>
        </Container>
    );
}
