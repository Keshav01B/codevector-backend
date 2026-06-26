const prisma = require("../prisma");

const getProducts = async (req, res) => {
  try {
    const { category, cursor } = req.query;

    const limit = 20;

    const where = {};

    if (category) {
      where.category = category;
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: [
        {
          updatedAt: "desc",
        },
        {
          id: "desc",
        },
      ],
      take: limit,
      ...(cursor && {
        cursor: {
          id: Number(cursor),
        },
        skip: 1,
      }),
    });

    const nextCursor =
  products.length > 0
    ? products[products.length - 1].id
    : null;

res.json({
  products,
  nextCursor,
  hasMore: products.length === limit,
});
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getProducts,
};