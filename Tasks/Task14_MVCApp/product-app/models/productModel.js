let products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Phone", price: 20000, category: "Electronics" }
];

module.exports = {
  getAll: () => products,

  getById: (id) => products.find(p => p.id === id),

  add: (product) => {
    products.push(product);
    return product;
  }
};