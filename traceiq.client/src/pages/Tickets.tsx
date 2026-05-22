import { useEffect, useState } from "react"
import { getTickets } from "../services/ticketService"
import type { Ticket } from "../types/Ticket"

function Tickets() {

    const [tickets, setTickets] = useState<Ticket[]>([])

    const loadTickets = async () => {
        const data = await getTickets()

        setTickets(data)
    }

    useEffect(() => {
        loadTickets()
    }, [])

    return (
        <div>

            <div className="flex items-center justify-between mb-6">

                <h1 className="text-3xl font-bold">
                    Tickets
                </h1>

                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
                    New Ticket
                </button>

            </div>

            <div className="grid gap-4">

                {tickets.map((ticket: Ticket) => (

                    <div
                        key={ticket.id}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
                    >

                        <div className="flex items-center justify-between mb-3">

                            <h2 className="text-xl font-semibold">
                                {ticket.title}
                            </h2>

                            <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm">
                                {ticket.status}
                            </span>

                        </div>

                        <p className="text-zinc-400">
                            Ticket ID: {ticket.id}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Tickets