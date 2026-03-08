// migrations/001_create_auth_tables.ts
import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema
    .createTable('users', (table) => {
      table.increments('id').primary();
      table.string('email', 255).unique().notNullable();
      table.string('password_hash', 255).notNullable();
      table.string('name', 255);
      table.string('verification_token', 255);
      table.string('reset_token', 255);
      table.timestamp('reset_token_expiry');
      table.boolean('is_verified').defaultTo(false);
      table.timestamps(true, true);
    })
    .createTable('sessions', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('session_token', 255).unique().notNullable();
      table.timestamp('expires_at').notNullable();
      table.timestamps(true, true);
    });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema
    .dropTable('sessions')
    .dropTable('users');
}