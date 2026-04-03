import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight: number;

    constructor(sku: string, name: string, price: number, weight: number) {
        super(sku, name, price);
        this.weight = weight;
    }

   //Add 10% tax for physical products
    getPriceWithTax(): number {
        return this.price * 1.10;
    }

    //Returns formatted weight
    get formattedWeight(): string {
      return `${this.weight} kg`;
    }

    displayDetails(): string {
        return `${super.displayDetails()} , Weight${this.weight} `;
    }
}