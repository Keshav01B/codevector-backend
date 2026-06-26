const { PrismaClient } = require("@prisma/client");
const { faker } = require("@faker-js/faker");

const prisma = new PrismaClient();

const categories = [
  "Electronics",
  "Clothing",
  "Books",
  "Sports",
  "Furniture",
  "Toys"
];

async function main() {
  console.log("Deleting old products...");

  await prisma.product.deleteMany();

  console.log("Generating products...");

  const batchSize = 5000;
  const total = 200000;

  for (let i = 0; i < total; i += batchSize) {
    const products = [];

    for (let j = 0; j < batchSize; j++) {
      products.push({
        name: faker.commerce.productName(),
        category: categories[Math.floor(Math.random() * categories.length)],
        price: parseFloat(faker.commerce.price()),
      });
    }

    await prisma.product.createMany({
      data: products,
    });

    console.log(`${i + batchSize} products inserted`);
  }

  console.log("Done!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });