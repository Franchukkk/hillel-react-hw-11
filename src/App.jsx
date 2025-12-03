import { Container, Row, Col, Button } from "react-bootstrap"
import AddTaskForm from "./components/AddTaskForm"
import TaskList from "./components/TaskList"
import { useSelector, useDispatch } from "react-redux"
import { addTask, deleteTask, toggleCompleted, clearAll } from "./store/tasksSlice"

export default function App() {
    const tasks = useSelector(state => state.tasks)
    const dispatch = useDispatch()

    return (
        <Container className="py-4">
            <Row>
                <Col md={4}>
                    <AddTaskForm onAdd={task => dispatch(addTask(task))} />
                    <Button
                        variant="danger"
                        className="mt-3"
                        onClick={() => dispatch(clearAll())}
                    >
                        очистити
                    </Button>
                </Col>

                <Col md={8}>
                    <TaskList
                        tasks={tasks}
                        onDelete={id => dispatch(deleteTask(id))}
                        onToggle={id => dispatch(toggleCompleted(id))}
                    />
                </Col>
            </Row>
        </Container>
    )
}
