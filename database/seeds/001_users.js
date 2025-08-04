const bcrypt = require('bcryptjs');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();
  
  // Hash passwords
  const adminPassword = await bcrypt.hash('admin123', 12);
  const customerPassword = await bcrypt.hash('customer123', 12);
  const driverPassword = await bcrypt.hash('driver123', 12);
  
  // Inserts seed entries
  await knex('users').insert([
    {
      email: 'admin@shoofly.com',
      password_hash: adminPassword,
      first_name: 'Admin',
      last_name: 'User',
      phone_number: '+1234567890',
      role: 'admin',
      email_verified: true,
      phone_verified: true,
    },
    {
      email: 'customer@example.com',
      password_hash: customerPassword,
      first_name: 'John',
      last_name: 'Customer',
      phone_number: '+1234567891',
      role: 'customer',
      email_verified: true,
    },
    {
      email: 'driver@example.com',
      password_hash: driverPassword,
      first_name: 'Jane',
      last_name: 'Driver',
      phone_number: '+1234567892',
      role: 'driver',
      email_verified: true,
      phone_verified: true,
      rating: 4.5,
      total_ratings: 10,
    },
  ]);
  
  console.log('✅ Users seeded successfully');
};
