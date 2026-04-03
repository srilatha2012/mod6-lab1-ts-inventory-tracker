import { Product } from "./Product.js";
export class DigitalProduct extends Product {

    fileSize : number;

    constructor(sku: string, name: string, price: number, fileSize: number) {
        super(sku,name, price);
        this.fileSize = fileSize;
    }
   //No tax for digitala products
    getPriceWithTax(): number {
        return this.price;
    }
   //Returns formatted file size
    getFormattedFilesixe(): string {
        return `${this.fileSize} MB`
    }

     //Returns product details including file size
    displayDetails(): string {
      return `${super.displayDetails()}, File Size ${this.fileSize}`;
    }
}