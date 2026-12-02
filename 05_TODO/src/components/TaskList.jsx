import React from "react";
import { Table, Button } from "react-bootstrap";

const ListTodo = ({ todos, handelDelete, handelEdit }) => {
    return (
        <div className="container mt-4">
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Sr No.</th>
                        <th>Task</th>
                        <th>Description</th>
                        <th colSpan={2} >
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map((t, index) => (
                        <tr key={t.id}>
                            <td>{index + 1}</td>
                            <td>{t.task}</td>
                            <td>{t.description}</td>
                            <td className="text-center">
                                <Button
                                    variant="outline-primary"
                                    onClick={() => handelEdit(t.id)}
                                >
                                    Edit
                                </Button>
                            </td>
                            <td className="text-center">
                                <Button
                                    variant="outline-danger"
                                    onClick={() => handelDelete(t.id)}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default ListTodo;