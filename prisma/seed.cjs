/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const menu = [
  {
    slug: "hearthfire-starters",
    name: "Hearthfire Starters",
    description: "Shared plates prepared over wood and stone.",
    order: 1,
    items: [
      {
        name: "Smoked Goat Cheese Crostini",
        description: "Charred sourdough, forest honey, toasted walnut.",
        price: 10.5,
        featured: true,
      },
      {
        name: "Iron Pot Mushroom Broth",
        description: "Wild mushroom broth, thyme oil, crisp shallot.",
        price: 8.0,
      },
    ],
  },
  {
    slug: "main-table",
    name: "Main Table",
    description: "Signature dishes inspired by Balkan countryside kitchens.",
    order: 2,
    items: [
      {
        name: "Castle Braised Lamb",
        description: "Slow braised lamb shoulder, root vegetables, red wine jus.",
        price: 24.5,
        featured: true,
      },
      {
        name: "Woodfired Trout",
        description: "River trout, burnt lemon butter, roasted fennel.",
        price: 21.0,
      },
      {
        name: "Hunter's Chicken",
        description: "Herb-marinated chicken, smoked pepper sauce, potato pave.",
        price: 19.0,
      },
    ],
  },
  {
    slug: "sweet-finale",
    name: "Sweet Finale",
    description: "Desserts with spice, smoke and warmth.",
    order: 3,
    items: [
      {
        name: "Spiced Plum Tart",
        description: "Plum compote, clove cream, toasted almonds.",
        price: 9.5,
      },
      {
        name: "Dark Cacao Custard",
        description: "Whipped cream, orange zest, sea salt brittle.",
        price: 8.5,
        featured: true,
      },
    ],
  },
];

async function main() {
  await prisma.menuItem.deleteMany();
  await prisma.menuCategory.deleteMany();

  for (const category of menu) {
    await prisma.menuCategory.create({
      data: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        order: category.order,
        items: {
          create: category.items.map((item) => ({
            name: item.name,
            description: item.description,
            price: item.price,
            featured: item.featured ?? false,
          })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
