// C:\Users\luisp\OneDrive\Escritorio\Back\Backend\migrations\20251113030657_add_numbre_to_users.js

exports.up = async function (knex) {
  await knex.schema.alterTable('users', (table) => {
    table.timestamp('numbre').nullable();
  });
};

exports.down = async function (knex) {
  await knex.schema.alterTable('users', (table) => {
    table.dropColumn('numbre');
  });
};
