import prisma from '../config/prisma.js';

export const getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.userId;

    const store = await prisma.store.findUnique({
      where: {
        ownerId
      },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const totalRatings = store.ratings.length;

    const averageRating = totalRatings === 0
      ? 0
      : store.ratings.reduce(
          (sum, rating) => sum + rating.value,
          0
        ) / totalRatings;

    const ratings = store.ratings.map((rating) => ({
      id: rating.id,
      value: rating.value,
      user: rating.user,
      createdAt: rating.createdAt
    }));

    res.json({
      success: true,
      data: {
        store: {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address
        },
        averageRating: Number(averageRating.toFixed(2)),
        totalRatings,
        ratings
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