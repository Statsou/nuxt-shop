import { incrementCounter } from '~~/server/counter/counter'

export default defineEventHandler(() => {
  return {
    counter: incrementCounter()
  }
})
