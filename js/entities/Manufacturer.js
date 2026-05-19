import{Product} from "./Product.js";
export class Manufacturer {
  name;
  product=[];
  country;
  surname;
  constructor(name='-', surname='-', country='-',product=null) {
    this.name = name;
    this.surname = surname;
    this.country = country;
    this.surname = surname;
  }
  isPosting(product){
    if(product!=null){
      product.getInfo();
    }
    this.product.push(product);

  }

}
