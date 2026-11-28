<?php
return [
  'mysql' => [
    'host' => '51.38.205.167',
    'port' => 3306,
    'database' => 'YOUR_DATABASE_NAME',
    'username' => 'YOUR_DATABASE_USERNAME',
    'password' => 'CHANGE_THIS_TO_A_NEW_PASSWORD',
    'charset' => 'utf8mb4',
  ],
  // Path to Firebase service-account JSON. Keep outside public web root.
  'firebase_service_account' => '/secure/path/firebase-service-account.json',
  'cors_origins' => [
    'https://YOUR-GITHUB-USERNAME.github.io',
  ],
  // IMPORTANT: Replace every table/column below with the real Owl schema.
  'owl' => [
    'account_table' => 'accounts',
    'account_id' => 'id',
    'account_username' => 'username',
    'character_table' => 'characters',
    'character_id' => 'id',
    'character_account_id' => 'account',
    'character_name' => 'charactername',
    'gamecoin_table' => 'accounts',
    'gamecoin_account_id' => 'id',
    'gamecoin_column' => 'gamecoins',
  ],
];
