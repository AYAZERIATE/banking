<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
       
        $userId = DB::table('users')->insertGetId([
            'name'       => 'Aya Zeriate',
            'email'      => 'aya@bankapp.com',
            'password'   => Hash::make('password123'),
            
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        
        $checkingId = DB::table('accounts')->insertGetId([
            'user_id'    => $userId,
            'type'       => 'Checking Account',
            'number'     => '**** 4589',
            'balance'    => 4821.43,
            'status'     => 'Active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('accounts')->insert([
            [
                'user_id'    => $userId,
                'type'       => 'Savings Account',
                'number'     => '**** 7812',
                'balance'    => 12350.00,
                'status'     => 'Active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'type'       => 'Business Account',
                'number'     => '**** 9635',
                'balance'    => 28150.75,
                'status'     => 'Active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

       
        DB::table('cards')->insert([
            [
                'user_id'    => $userId,
                'type'       => 'Visa',
                'holder'     => 'Aya Zeriate',
                'number'     => '**** **** **** 4589',
                'expiry'     => '12/29',
                'status'     => 'Active',
                'limit'      => 5000,
                'spent'      => 1243.50,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'type'       => 'MasterCard',
                'holder'     => 'Aya Zeriate',
                'number'     => '**** **** **** 7812',
                'expiry'     => '08/28',
                'status'     => 'Frozen',
                'limit'      => 3000,
                'spent'      => 890.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'type'       => 'Visa',
                'holder'     => 'Aya Zeriate',
                'number'     => '**** **** **** 9635',
                'expiry'     => '03/27',
                'status'     => 'Active',
                'limit'      => 8000,
                'spent'      => 4120.75,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

       
        DB::table('transactions')->insert([
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Salary',
                'category'   => 'Income',
                'amount'     => 3500.00,
                'date'       => '2024-06-18',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Netflix',
                'category'   => 'Subscription',
                'amount'     => -20.00,
                'date'       => '2024-06-20',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Amazon',
                'category'   => 'Shopping',
                'amount'     => -85.00,
                'date'       => '2024-06-21',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Freelance',
                'category'   => 'Income',
                'amount'     => 600.00,
                'date'       => '2024-06-22',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Electricity',
                'category'   => 'Bills',
                'amount'     => -120.00,
                'date'       => '2024-06-23',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Spotify',
                'category'   => 'Subscription',
                'amount'     => -15.00,
                'date'       => '2024-06-12',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id'    => $userId,
                'account_id' => $checkingId,
                'name'       => 'Starbucks',
                'category'   => 'Food',
                'amount'     => -6.50,
                'date'       => '2024-06-05',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}