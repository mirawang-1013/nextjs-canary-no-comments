const express = require('express')
const { ApolloServer, gql } = require('apollo-server-express')


const typeDefs = gql`
  type Query {
    hello: String
  }
`


const resolvers = {
  Query: {
    hello: () => 'Hello world!',
  },
}

async function startApolloServer(typeDefs, resolvers) {
  const server = new ApolloServer({ typeDefs, resolvers })
  const app = express()
  await server.start()
  server.applyMiddleware({ app, path: '/graphql' })
}

startApolloServer(typeDefs, resolvers).catch(console.error)
