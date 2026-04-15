import { createGatewayRuntime } from '@graphql-hive/gateway-runtime'
import { createServer } from 'node:http'

import supergraph from '../build/supergraph.graphql?raw'

function main() {
  const gateway = createGatewayRuntime({
    supergraph,
  })
  const server = createServer(gateway)

  server.listen(5000, () => {
    console.info('Server is running on http://localhost:5000/graphql')
  })
}

main()
