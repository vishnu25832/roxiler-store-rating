import prisma from '../config/prisma.js';

export const createStore = async (req, res) => {
  try {
    const {
      name,
      email,
      address,
      ownerId
    } = req.body;

    if (!name || !email || !address || !ownerId) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const owner = await prisma.user.findUnique({
      where: { id: ownerId }
    });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: 'Store owner not found'
      });
    }

    if (owner.role !== 'STORE_OWNER') {
      return res.status(400).json({
        success: false,
        message: 'User must have STORE_OWNER role'
      });
    }

    const existingStore = await prisma.store.findFirst({
      where: {
        OR: [
          { email },
          { ownerId }
        ]
      }
    });

    if (existingStore) {
      return res.status(409).json({
        success: false,
        message: existingStore.email === email
          ? 'Store email already exists'
          : 'Store owner already has a store'
      });
    }

    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        ownerId: true,
        createdAt: true
      }
    });

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      data: { store }
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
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
          email: {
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
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        ratings: {
          select: {
            value: true
          }
        }
      }
    });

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
        owner: store.owner,
        averageRating: Number(averageRating.toFixed(2)),
        totalRatings,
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