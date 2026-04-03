import { Product } from "./Product.js";
export class DigitalProduct extends Product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    //No tax for digitala products
    getPriceWithTax() {
        return this.price;
    }
    //Returns formatted file size
    getFormattedFilesixe() {
        return `${this.fileSize} MB`;
    }
    //Returns product details including file size
    displayDetails() {
        return `${super.displayDetails()}, File Size ${this.fileSize}`;
    }
}
//# sourceMappingURL=DigitalProduct.js.map