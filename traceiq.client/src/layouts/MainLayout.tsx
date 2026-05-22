import type { ReactNode } from "react"
import { Link } from "react-router-dom"

type MainLayoutProps = {
    children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {

    return (
        <div className="flex h-screen bg-zinc-950 text-white">

            <aside className="w-64 border-r border-zinc-800 bg-zinc-900 p-6">

                <h1 className="text-3xl font-bold mb-10 text-blue-400">
                    TraceIQ
                </h1>

                <nav className="space-y-3">

                    <Link
                        to="/"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/tickets"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                    >
                        Tickets
                    </Link>

                    <Link
                        to="/create-ticket"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                    >
                        Create Ticket
                    </Link>

                    <Link
                        to="/knowledge-base"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                    >
                        Knowledge Base
                    </Link>

                </nav>

            </aside>

            <div className="flex-1 flex flex-col">

                <header className="h-16 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between px-6">

                    <h2 className="text-lg font-semibold">
                        Engineering Issue Platform
                    </h2>

                    <div className="text-sm text-zinc-400">
                        Welcome, Engineer
                    </div>

                </header>

                <main className="flex-1 overflow-auto p-6 bg-zinc-950">
                    {children}
                </main>

            </div>

        </div>
    )
}

export default MainLayout