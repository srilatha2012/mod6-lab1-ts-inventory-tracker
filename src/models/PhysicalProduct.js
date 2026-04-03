import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    //Add 10% tax for physical products
    getPriceWithTax() {
        return this.price * 1.10;
    }
    //Returns formatted weight
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    displayDetails() {
        return `${super.displayDetails()} , Weight${this.weight} `;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map