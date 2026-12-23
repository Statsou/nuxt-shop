import brands from '../../data/brands.json'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const brand = brands.find((brand) => brand.id === id)

  if (!brand) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Brand not found'
    })
  }

  return brand
})
