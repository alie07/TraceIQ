import { BrowserRouter, Routes, Route } from "react-router-dom"

import MainLayout from "./layouts/MainLayout"
import Tickets from "./pages/Tickets"
import CreateTicket from "./pages/CreateTicket"

function App() {
    return (
        <BrowserRouter>

            <MainLayout>

                <Routes>
                    <Route path="/" element={<Tickets />} />

                    <Route
                        path="/create-ticket"
                        element={<CreateTicket />}
                    />
                </Routes>

            </MainLayout>

        </BrowserRouter>
    )
}

export default App