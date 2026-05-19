export class Product {
  name;
  description;
  price;
  discount;
  constructor(name='-', description='-', price=0,discount=0) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.discount=discount;
  }
  getInfo(){
    return this.name+" "+this.description+" "+this.price;

  }
}
