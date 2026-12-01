import { writeFileSync } from 'node:fs'
import { buildRules } from '../src/dnr-rules.js'

writeFileSync('dist/rules.json', JSON.stringify(buildRules(), null, 2) + '\n')
