import { decrementCounter } from '~~/server/counter/counter'

export default defineEventHandler(() => {
  return {
    counter: decrementCounter()
  }
})
