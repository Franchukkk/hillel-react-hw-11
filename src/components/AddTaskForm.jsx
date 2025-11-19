import { Formik, Form, Field, ErrorMessage } from "formik";
import { Card, Button } from "react-bootstrap";
import * as Yup from "yup";
import PropTypes from "prop-types";

const schema = Yup.object({
    title: Yup.string().required("обов’язкове поле"),
    body: Yup.string().optional(),
});

export default function AddTaskForm({ onAdd }) {
    return (
        <Card>
            <Card.Body>
                <Card.Title>додати задачу</Card.Title>

                <Formik
                    initialValues={{ title: "", body: "" }}
                    validationSchema={schema}
                    onSubmit={(values, { resetForm }) => {
                        onAdd(values);
                        resetForm();
                    }}
                >
                    {() => (
                        <Form>
                            <div className="mb-3">
                                <label className="form-label">заголовок</label>
                                <Field name="title" className="form-control" />
                                <div className="text-danger small">
                                    <ErrorMessage name="title" />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">опис</label>
                                <Field
                                    as="textarea"
                                    name="body"
                                    className="form-control"
                                    rows={3}
                                />
                            </div>

                            <Button type="submit">додати</Button>
                        </Form>
                    )}
                </Formik>
            </Card.Body>
        </Card>
    );
}

AddTaskForm.propTypes = {
    onAdd: PropTypes.func.isRequired,
};
