export const CONFIG = {
  studentId: process.env.STUDENT_ID || '23120146',
  storefrontUrl: process.env.STOREFRONT_URL || 'http://localhost:5173',
  adminUrl: process.env.ADMIN_URL || 'http://localhost:5174',
  apiUrl: process.env.API_URL || 'http://localhost:3000/api',
  seedAccounts: {
    customer: {
      email: 'test@eshop.com',
      password: 'Test1234!',
    },
    admin: {
      email: 'admin@eshop.com',
      password: 'Admin123!',
    },
  },
} as const;
