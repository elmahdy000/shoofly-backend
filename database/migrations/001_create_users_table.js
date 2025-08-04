/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('email').unique().notNullable();
    table.string('password_hash').notNullable();
    table.string('first_name').notNullable();
    table.string('last_name').notNullable();
    table.string('phone_number');
    table.enum('role', ['customer', 'driver', 'admin']).defaultTo('customer');
    table.enum('status', ['active', 'inactive', 'suspended']).defaultTo('active');
    table.text('profile_image_url');
    table.decimal('rating', 3, 2).defaultTo(0);
    table.integer('total_ratings').defaultTo(0);
    table.boolean('email_verified').defaultTo(false);
    table.boolean('phone_verified').defaultTo(false);
    table.timestamps(true, true);
    
    // Indexes
    table.index('email');
    table.index('role');
    table.index('status');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('users');
};
