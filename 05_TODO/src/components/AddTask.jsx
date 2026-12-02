import React, { useEffect, useState } from "react";

const AddTask = ({ handelAdd, editVal }) => {
    const [input, setInput] = useState({
        task: "",
        description: "",
    });

    useEffect(() => {
        if (editVal) {
            setInput({
                task: editVal.task,
                description: editVal.description,
            });
        } else {
            setInput({
                task: "",
                description: "",
            });
        }
    }, [editVal]);

    const handelChange = (filed, e) => {
        setInput((prev) => ({
            ...prev,
            [filed]: e.target.value,
        }));
    };

    const handelSubmit = (e) => {
        e.preventDefault();

        handelAdd(input);

        setInput({
            task: "",
            description: "",
        });
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "500px" }}>
            <form onSubmit={handelSubmit}>
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="enter a task"
                        value={input.task}
                        onChange={(e) => handelChange("task", e)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="enter description"
                        value={input.description}
                        onChange={(e) => handelChange("description", e)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    {editVal ? "update" : "add"}
                </button>
            </form>
        </div>
    );
};

export default AddTask;