import {
    createEncapsulateTransform,
  defineConfig,
  loadGraphQLHTTPSubgraph,
} from '@graphql-mesh/compose-cli'

export const composeConfig = defineConfig({
  subgraphs: [
    {
      sourceHandler: loadGraphQLHTTPSubgraph('Subgraph1', {
        source: '../subgraph1/build/schema.graphql',
        endpoint: 'http://localhost:5001/graphql',
      }),
      transforms: [
        createEncapsulateTransform({
          name: 'Subgraph1',
          applyTo: { query: true, mutation: true, subscription: true },
        }),
      ],
    },
    {
      sourceHandler: loadGraphQLHTTPSubgraph('Subgraph2', {
        source: '../subgraph2/build/schema.graphql',
        endpoint: 'http://localhost:5002/graphql',
      }),
      transforms: [
        createEncapsulateTransform({
          name: 'Subgraph2',
          applyTo: { query: true, mutation: true, subscription: true },
        }),
      ],
    },
  ],
  additionalTypeDefs: `
  extend type TargetType {
    complexDataItem: SubComplexDataFieldType
      @resolveTo(
        requiredSelectionSet: "{ id }"
        sourceName: "Subgraph1"
        sourceTypeName: "Query"
        sourceFieldName: "_encapsulated_Subgraph1_complexData"
        sourceArgs: { id: "{root.id}" }
        result: "items[0]"
      )
  }
  `,
})
