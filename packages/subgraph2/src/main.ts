import { createYoga } from 'graphql-yoga'
import { createServer } from 'node:http'

import { schema } from './schema'

function main() {
  const yoga = createYoga({ schema })
  const server = createServer(yoga)

  server.listen(5002, () => {
    console.info('Server is running on http://localhost:5002/graphql')
  })
}

main()
