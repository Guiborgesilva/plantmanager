import axios from 'axios'

const api = axios.create({
    baseURL: 'http://192.168.1.17:3333'
})

api.interceptors.response.use(
    async (response) => {
        // Altere o 1500 para o tempo que quiser (em milissegundos)
        await new Promise((resolve) => setTimeout(resolve, 700))
        return response
    },
    async (error) => {
        await new Promise((resolve) => setTimeout(resolve, 700))
        return Promise.reject(error)
    }
)

export default api
