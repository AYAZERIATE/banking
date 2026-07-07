<?php

namespace Database\Seeders;

use App\Models\Account;
use App\Models\Card;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Crée Aya avec ses vraies données ──
        $aya = User::factory()->aya()->create([
            'password' => bcrypt('password123'),
        ]);

        // ── 3 comptes pour Aya ──
        $checking = Account::factory()->checking()->active()->create([
            'user_id' => $aya->id,
            'number'  => '**** 4589',
            'balance' => 4821.43,
        ]);

        Account::factory()->savings()->active()->create([
            'user_id' => $aya->id,
            'number'  => '**** 7812',
            'balance' => 12350.00,
        ]);

        Account::factory()->business()->active()->create([
            'user_id' => $aya->id,
            'number'  => '**** 9635',
            'balance' => 28150.75,
        ]);

        // ── 3 cartes pour Aya ──
        Card::factory()->visa()->active()->create([
            'user_id' => $aya->id,
            'holder'  => 'Aya Zeriate',
            'number'  => '**** **** **** 4589',
            'expiry'  => '12/29',
            'limit'   => 5000,
            'spent'   => 1243.50,
        ]);

        Card::factory()->mastercard()->frozen()->create([
            'user_id' => $aya->id,
            'holder'  => 'Aya Zeriate',
            'number'  => '**** **** **** 7812',
            'expiry'  => '08/28',
            'limit'   => 3000,
            'spent'   => 890.00,
        ]);

        Card::factory()->visa()->nearLimit()->create([
            'user_id' => $aya->id,
            'holder'  => 'Aya Zeriate',
            'number'  => '**** **** **** 9635',
            'expiry'  => '03/27',
            'limit'   => 8000,
            'spent'   => 4120.75,
        ]);

        // ── Transactions réelles pour Aya ──
        $realTransactions = [
            ['name' => 'Salary',      'category' => 'Income',       'amount' =>  3500.00, 'date' => '2024-06-18'],
            ['name' => 'Netflix',     'category' => 'Subscription', 'amount' =>   -20.00, 'date' => '2024-06-20'],
            ['name' => 'Amazon',      'category' => 'Shopping',     'amount' =>   -85.00, 'date' => '2024-06-21'],
            ['name' => 'Freelance',   'category' => 'Income',       'amount' =>   600.00, 'date' => '2024-06-22'],
            ['name' => 'Electricity', 'category' => 'Bills',        'amount' =>  -120.00, 'date' => '2024-06-23'],
            ['name' => 'Spotify',     'category' => 'Subscription', 'amount' =>   -15.00, 'date' => '2024-06-12'],
            ['name' => 'Starbucks',   'category' => 'Food',         'amount' =>    -6.50, 'date' => '2024-06-05'],
        ];

        foreach ($realTransactions as $t) {
            Transaction::create([
                'user_id'    => $aya->id,
                'account_id' => $checking->id,
                ...$t,
            ]);
        }

        // ── 5 utilisateurs aléatoires avec données faker ──
        User::factory(5)->create()->each(function ($user) {
            $account = Account::factory()->active()->create([
                'user_id' => $user->id,
            ]);

            Card::factory(2)->active()->create([
                'user_id' => $user->id,
                'holder'  => $user->name,
            ]);

            Transaction::factory(10)->create([
                'user_id'    => $user->id,
                'account_id' => $account->id,
            ]);
        });
    }
}