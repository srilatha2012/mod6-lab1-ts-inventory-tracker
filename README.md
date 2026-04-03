

1. How does TypeScript enforce type safety in this object-oriented program?
2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

## Challenges faced and how I solved them
One chalenge I faced was when I try to use `export` in my typescript class so I could import it into other files . I got an error because my project was treating the file as a CommonJS module, while I was writing it using module syntax.

After checking my configuration, I found that `tsconfig.json` had "module" : "nodenext" but `package.json` had "type": "commonJS". So, this mismatch caused Typescript to complain

I fixed the issue by changing "type" : "commonJS" to "type":"module" in `package.json`. This allowed me to use `export` and `import`  correctly and helped me better understanding how Typescript module settings work