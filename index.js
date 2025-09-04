// Developer: Dianojohnpaul Hash

// Product data
const products = [
  {id: 12, name: "Lenovo Legion 10", category: "Electronics", price: "65,000.00", quantity: 120, seller: "JD Shop"},
  {id: 14, name: "IPhone 15 Pro", category: "Electronics", price: "78,999.00", quantity: 87, seller: "DC Electronics"},
  {id: 29, name: "Kiowa Rice Cooker", category: "Home & Appliances", price: "450.00", quantity: 45, seller: "AJ Store"},
  {id: 70, name: "JBL Speaker", category: "Electronics", price: "10,000.00", quantity: 70, seller: "AJ Store"},
  {id: 24, name: "Standard Iron", category: "Home & Appliances", price: "185.00", quantity: 28, seller: "XYZ Shop"},
  {id: 30, name: "Coxia Smart TV", category: "Electronics", price: "25,000.00", quantity: 50, seller: "JD Shop"},
  {id: 16, name: "Johnson Baby Bath Soap", category: "Skin Care", price: "75.00", quantity: 28, seller: "AJ Store"},
  {id: 59, name: "Poco F6 Pro", category: "Electronics", price: "20,500.00", quantity: 50, seller: "DC Electronics"},
  {id: 31, name: "Bench Polo Shirt", category: "Mens Wear", price: "789.99", quantity: 100, seller: "Bench Official"}
];

const api = {
  
  getDeveloper: () => 'Dianojohnpaul Hash',

  getProducts: () => products,

  getElectronics: () => products.filter(p => p.category === "Electronics"),

  getProductById: (id) => products.find(p => p.id === id),

  addProduct: (product) => {
    products.push(product);
    return product;
  },

  updateProduct: (id, updatedData) => {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = {...products[index], ...updatedData};
      return products[index];
    }
    return null;
  },

  deleteProduct: (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      return products.splice(index, 1)[0];
    }
    return null;
  }
};

console.log(api.getDeveloper());                      
console.log(api.getProducts());                      
console.log(api.getElectronics());                    
console.log(api.getProductById(14));                  
console.log(api.addProduct({id: 99, name: "Test", category: "Test", price: "0", quantity: 1, seller: "Test"})); 
console.log(api.updateProduct(12, {price: "60,000.00"})); 
console.log(api.deleteProduct(16));                  