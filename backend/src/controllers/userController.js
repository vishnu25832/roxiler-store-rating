import prisma from '../config/prisma.js';

export const getStores = async (req, res) => {
  try {
    const {
      search = '',
      sortBy = 'name',
      sortOrder = 'asc'
    } = req.query;

    const allowedSortFields = [
      'name',
      'email',
      'address',
      'createdAt'
    ];

    const allowedSortOrders = ['asc', 'desc'];

    const orderField = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'name';

    const orderDirection = allowedSortOrders.includes(sortOrder)
      ? sortOrder
      : 'asc';

    const where = {};

    if (search.trim()) {
      where.OR = [
        {
          name: {
            contains: search.trim(),
            mode: 'insensitive'
          }
        },
        {
          address: {
            contains: search.trim(),
            mode: 'insensitive'
          }
        }
      ];
    }

    const stores = await prisma.store.findMany({
      where,
      orderBy: {
        [orderField]: orderDirection
      },
      include: {
        ratings: {
          select: {
            value: true
          }
        }
      }
    });

    const userRatings = await prisma.rating.findMany({
      where: {
        userId: req.user.userId
      },
      select: {
        storeId: true,
        value: true
      }
    });

    const userRatingMap = new Map(
      userRatings.map((rating) => [
        rating.storeId,
        rating.value
      ])
    );

    const formattedStores = stores.map((store) => {
      const totalRatings = store.ratings.length;

      const averageRating = totalRatings === 0
        ? 0
        : store.ratings.reduce(
            (sum, rating) => sum + rating.value,
            0
          ) / totalRatings;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: Number(averageRating.toFixed(2)),
        totalRatings,
        userRating: userRatingMap.get(store.id) ?? null,
        createdAt: store.createdAt
      };
    });

    res.json({
      success: true,
      data: {
        stores: formattedStores,
        count: formattedStores.length
      }
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
export const rateStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { value } = req.body;
    const userId = req.user.userId;

    if (value === undefined || value === null) {
      return res.status(400).json({
        success: false,
        message: 'Rating value is required'
      });
    }

    if (!Number.isInteger(value) || value < 1 || value > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be an integer between 1 and 5'
      });
    }

    const store = await prisma.store.findUnique({
      where: {
        id: storeId
      }
    });

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId
        }
      }
    });

    let rating;

    if (existingRating) {
      rating = await prisma.rating.update({
        where: {
          id: existingRating.id
        },
        data: {
          value
        }
      });
    } else {
      rating = await prisma.rating.create({
        data: {
          value,
          userId,
          storeId
        }
      });
    }

    res.status(existingRating ? 200 : 201).json({
      success: true,
      message: existingRating
        ? 'Rating updated successfully'
        : 'Rating submitted successfully',
      data: {
        rating
      }
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};