import axios from "axios"

const API_URL = "http://localhost:5207/api/ticket"

export const getTickets = async () => {
    const response = await axios.get(API_URL)

    return response.data
}