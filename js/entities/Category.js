import{Product} from "./Product.js";
export class Category{
  name;
  description;
  quantity;
  products=[];
  constructor(name='-', description='-', quantity='-', products=[]){
    this.name = name;
    this.description = description;
    this.quantity = quantity;
    for(let i=0;i<products.length;i++){
      this.products[i]=products;
    }
  }
  addProduct(product,index){
    this.products.push(product,index);
  }
  deleteProduct(product){
    this.products.splice(this.products.indexOf(product), 1);
  }
  replaceProduct(product,product2){
    let index = this.products.indexOf(product);
    this.products.splice(this.products.indexOf(product),1);
    this.products.push(product2,index);

  }

}
