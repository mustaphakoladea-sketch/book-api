import express from 'express'
import postsRouter from './routes/posts.js'
import logger from './middleware/logger.js'

const app = express()

const PORT = 3000

app.use(express.json())

app.use(logger)

app.get('/', (req, res) => {
    res.status(200).send('welcome to post channal!')
})

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok'
    })
})


app.use('/posts', postsRouter)


app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    })
})


app.use((err, req, res, next) => {
    console.error(err)

    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    })
})


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})



