# resolve-to-result-mangling-test

```shell
npm run build && npm run start
```

```graphql
query Q1 {
  Subgraph2 {
    targetQuery {
      targets {
        id
        complexDataItem {
          key
          value
        }
      }
    }
  }
}
```
