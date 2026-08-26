import prisma from '../config/prisma.js';
import bcrypt from 'bcryptjs';

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalNormalUsers,
      totalStoreOwners,
      totalStores,
      totalRatings
    ] = await Promise.all([
      prisma.user.count(),

      prisma.user.count({
        where: {
          role: 'NORMAL_USER'
        }
      }),

      prisma.user.count({
        where: {
          role: 'STORE_OWNER'
        }
      }),

      prisma.store.count(),

      prisma.rating.count()
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalNormalUsers,
        totalStoreOwners,
        totalStores,
        totalRatings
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

export const getUsers = async (req, res) => {
  try {
    const {
      search = '',
      role,
      sortBy = 'name',
      sortOrder = 'asc'
    } = req.query;

    const allowedSortFields = [
      'name',
      'email',
      'address',
      'role',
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

    if (role) {
      where.role = role;
    }

    const users = await prisma.user.findMany({
      where,
      orderBy: {
        [orderField]: orderDirection
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true
      }
    });

    res.json({
      success: true,
      data: {
        users,
        count: users.length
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
export const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      address,
      role
    } = req.body;

    if (!name || !email || !password || !address || !role) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const allowedRoles = ['ADMIN', 'NORMAL_USER', 'STORE_OWNER'];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role'
      });
    }

    if (name.length < 20 || name.length > 60) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 20 and 60 characters'
      });
    }

    if (address.length > 400) {
      return res.status(400).json({
        success: false,
        message: 'Address must not exceed 400 characters'
      });
    }

    if (password.length < 8 || password.length > 16) {
      return res.status(400).json({
        success: false,
        message: 'Password must be between 8 and 16 characters'
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
        role
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true
      }
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: { user }
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};