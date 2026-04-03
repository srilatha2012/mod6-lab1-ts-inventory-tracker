import { Product } from "../models/Product.js";


//Utility funcation to calculate the price with tax
export function calculateTax(product: Product): number {
    return product.getPriceWithTax();
}