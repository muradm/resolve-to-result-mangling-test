import { createSchema } from 'graphql-yoga'
 
export const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type TargetType {
      id: String
    }

    type TargetQuery {
      targets: [TargetType]
    }

    type Query {
      targetQuery: TargetQuery
    }
  `,
  resolvers: {
    Query: {
      targetQuery: () => ({}),
    },
    TargetQuery: {
      targets: () => [{ id: 'nullish' }, { id: 'empty' }, { id: 'full' }],
    },
  }
})
