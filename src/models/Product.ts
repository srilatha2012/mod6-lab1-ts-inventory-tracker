//class Product {
    export class Product {
    //unique product code
    sku : string;

    // product name
    name : string;

    //product price before task
    price : number;
    
    //Constructor to initialize product details
    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
   //Returns product details as a formatted string
    displayDetails(): string {
      return `SKU: ${this.sku}, Name: ${this.name}, Price:${this.price}`;
    }

    //Returns price after adding tax
    getPriceWithTax(): number {
      return this.price;
    }

}