import express from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()
app.use(express.json())

app.get('/usuarios', async (req, res) => {
  const { email, name, age } = req.query
  let users

  if (email || name || age) {
    users = await prisma.user.findMany({
      where: {
        email: email ? { contains: email } : undefined,
        name: name ? { contains: name } : undefined,
        age: age ? age : undefined,
      }
    })
  } else {
    users = await prisma.user.findMany()
  }

  res.json(users)
})

app.post('/usuarios', async (req, res) => {
  const user = await prisma.user.create({
    data: {
      email: req.body.email,
      name: req.body.name,
      age: req.body.age,
    }
  })
  res.status(201).json(user)
})

app.put('/usuarios/:id', async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: {
      email: req.body.email,
      name: req.body.name,
      age: req.body.age,
    }
  })
  res.status(200).json(user)
})

app.delete('/usuarios/:id', async (req, res) => {
  await prisma.user.delete({
    where: { id: req.params.id }
  })
  res.status(204).json({ message: 'Usuário deletado com sucesso' })
})

app.listen(3531, () => {
  console.log('Servidor rodando na porta 3531')
})