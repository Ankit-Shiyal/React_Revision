
import React, { useEffect, useState } from 'react'

const AddTask = ({handelAdd, editVal}) => {

    const [input, setInput] = useState({
        task: "",
        description: ""

    })
    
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
            [filed]: e.target.value
        }))
    }

    const handelSubmit = (e) => {
        e.preventDefault()

        handelAdd(input)

        setInput({
            task: "",
            description: ""
        })
    }
    return (
        <>
            <form onSubmit={handelSubmit}>
                <input type="text" placeholder='enter a task' value={input.task} onChange={(e)=>handelChange("task", e)} required />
                <br />
                <input type="text" placeholder='enter description' value={input.description} onChange={(e)=>handelChange("description", e)} required />
                <br />
                <button type='submit'>{editVal ?"update" :"add"}</button>
            </form>

        </>
    )
}

export default AddTask