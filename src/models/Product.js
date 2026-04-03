//class Product {
export class Product {
    //unique product code
    sku;
    // product name
    name;
    //product price before task
    price;
    //Constructor to initialize product details
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    //Returns product details as a formatted string
    displayDetails() {
        return `SKU: ${this.sku}, Name: ${this.name}, Price:${this.price}`;
    }
    //Returns price after adding tax
    getPriceWithTax() {
        return this.price;
    }
}
//# sourceMappingURL=Product.js.map