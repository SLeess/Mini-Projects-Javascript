 /**
  * This = reference to the object where THIS is used
  *           the object depends on the immediate context
  *             person.name = this.name
  */

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log('Product: '+ this.name);
        console.log('Price: '+ this.price);
    }

    _calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}


 const product1 = new Product('Terste', 15.45);
 console.log(product1._calculateTotal(15));