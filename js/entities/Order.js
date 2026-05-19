import{Product} from "./Product.js";
import{Customer} from "./Customer.js";
export class Order{
  product;
  customer;
  constructor(product=null, customer=null) {
    this.product = product;
    this.customer = customer;
  }
  order(product=null, customer=null) {
    this.product = product;
    this.customer = customer;
  }
}
