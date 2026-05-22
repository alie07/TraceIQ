import { useState } from "react"
import axios from "axios"

function CreateTicket() {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const submitTicket = async () => {

        await axios.post(
            "http://localhost:5207/api/ticket",
            {
                title,
                description,
                status: "Open",
                priority: "Medium"
            }
        )

        alert("Ticket Created")
    }

    return (
        <div className="space-y-4">

            <h1 className="text-2xl font-bold">
                Create Ticket
            </h1>

            <input
                className="border p-2 w-full"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="border p-2 w-full"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button
                className="bg-black text-white px-4 py-2 rounded"
                onClick={submitTicket}
            >
                Submit
            </button>

        </div>
    )
}

export default CreateTicket