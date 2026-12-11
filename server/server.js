const express = require('express')

const app = express()
const port = 3000

app.use(express.json())

app.get('/', (request, response) => {
  response.send('Hello from my backend!')
})

app.get('/api/hello', (request, response) => {
  response.json({
    message: 'Hello from my backend!',
  })
})

app.post('/api/messages', (request, response) => {
  const { name, email, message } = request.body

  response.json({
    received: {
      name,
      email,
      message,
    },
  })
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})