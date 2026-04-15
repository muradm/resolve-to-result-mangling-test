import { printSchema } from 'graphql'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'

import { schema } from './schema'

const schemaSDL = printSchema(schema)

if (!existsSync('build')) mkdirSync('build')
writeFileSync('build/schema.graphql', schemaSDL)
