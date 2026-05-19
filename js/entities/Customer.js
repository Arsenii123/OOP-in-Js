import{Order} from "./Order.js";
export class Customer{
  name;
  homeadress;
  email;
  phone;
  product;
  constructor(name='-', homeadress=0, email='-', phone='-',product=null){
    this.name = name;
    this.homeadress = homeadress;
    this.email = email;
    this.phone = phone;
    this.product = product;
  }
  makeOrder(order){
    order.order(this,this.product);
  }

}
