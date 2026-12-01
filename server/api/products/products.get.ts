import products from '../../data/products.json'

export default defineEventHandler(() => {
  const productsList = products.map(product => ({
  id: product.id,
  title: product.title,
  price: product.price,
  rating: product.rating,
  stock: product.stock,
  image: product.image
}))

  return productsList
})
