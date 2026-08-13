import { getCounter } from '~~/server/counter/counter'

export default defineEventHandler(() => {
  return getCounter()
})
