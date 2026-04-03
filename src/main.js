import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
const physicalProduct = new PhysicalProduct("P101", "Laptop", 1000, 2.5);
const digitalProduct = new DigitalProduct("D201", "E-Book", 25, 15);
const products = [
    new PhysicalProduct("P101", "Laptop", 1000, 2.5),
    new DigitalProduct("D201", "E-Book", 25, 15),
    new PhysicalProduct("P102", "Phone", 400, 0.8),
    new DigitalProduct("D203", "Software", 120, 250)
];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${calculateTax(product)}`);
}
//# sourceMappingURL=main.js.map