import{Product} from "./Product.js";
export class Cart{
  favourites=[];
  constructor(favorites=[]){
      this.favourites = [...favorites]; // копируем массив


  }
  addProduct(product=new Product(),index=this.favourites.length){
    this.favourites.push(product,index);
  }
  deleteProduct(product=new Product()){
    this.favourites.splice(this.favourites.indexOf(product), 1);
  }
  showInfo(){
    for(let i in this.favourites){
      console.log(i.getInfo());
    }
  }
}
