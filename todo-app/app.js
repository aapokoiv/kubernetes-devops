import path from 'node:path'
import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.sendFile(path.resolve('./index.html'))
})

export default app
