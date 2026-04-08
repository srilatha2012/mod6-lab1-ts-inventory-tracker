## Inventory Tracker

## Project Overview
The Inventory Tracker is a TypeScript and Object-Oriented programming project and it disigned to manage different types of products in an inventory system. 

The program uses a base `Product` class and extends it with product types like `Physical Product` and `Digital Product`. Each product can calculate its final price with tax and display its details

## Features
 - Create and manage products with common properties like SKU, name, price
 - Calculate product price with tax
 - Dispaly product details 
 - Use TypeScript type safety 
 - Apply Object-Oriented programming principles for clean and re usable code

## Technologies used
 - Typescript 
 - Node.js

 ## Program Structure
 src/ 
   models/
    Product.ts
    PhysicalProduct.ts
    DigittalProduct.ts
   Utils/
    taxCalculator.ts
   main.ts 

## Challenges faced and how I solved them
One chalenge I faced was when I try to use `export` in my typescript class so I could import it into other files . I got an error because my project was treating the file as a CommonJS module, while I was writing it using module syntax.

After checking my configuration, I found that `tsconfig.json` had "module" : "nodenext" but `package.json` had "type": "commonJS". So, this mismatch caused Typescript to complain

I fixed the issue by changing "type" : "commonJS" to "type":"module" in `package.json`. This allowed me to use `export` and `import`  correctly and helped me better understanding how Typescript module settings work

## Reflection
1. How does TypeScript enforce type safety in this object-oriented program?
TypeScript enforces type safety in this Object-oriented program by making sure class properties, method parameters, and return values use the correct data types. It checks for errors during development 

2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
Inheritance reduced code duplication by allowing PshysicalProduct and DititalProduct to reuse the common properties and methods from the Product base class such as sku, name, price and displayDetails(). 

3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
Using encapsulation and access modifiers helps protect the data inside classes and control how it is accessed or changed. public members can be used anywhere, private members can be used inside the same class, and protected members can be used in same class and subclasses. 

4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
Ploymorphism would make this extention straitforward because a new SubscriptionProduct class could be created using the same base Product structure and method names.New Product types can be added without changing the existing code much. 
