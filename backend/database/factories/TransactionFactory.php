<?php

namespace Database\Factories;

use App\Models\Account;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TransactionFactory extends Factory
{
    public function definition(): array
    {
        $category = fake()->randomElement([
            'Income',
            'Shopping',
            'Subscription',
            'Bills',
            'Food',
            'Transport',
            'Health',
        ]);

        return [
            'user_id'    => User::factory(),
            'account_id' => Account::factory(),
            'name'       => $this->nameForCategory($category),
            'category'   => $category,
            'amount'     => $this->amountForCategory($category),
            'date'       => fake()->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
        ];
    }

    /**
     * Income transaction state
     */
    public function income(): static
    {
        return $this->state(fn () => [
            'category' => 'Income',
            'name'     => fake()->randomElement(['Salary', 'Freelance', 'Bonus', 'Refund']),
            'amount'   => fake()->randomFloat(2, 500, 5000),
        ]);
    }

    /**
     * Expense transaction state
     */
    public function expense(): static
    {
        return $this->state(fn () => [
            'category' => fake()->randomElement(['Shopping', 'Bills', 'Food', 'Transport']),
            'name'     => fake()->randomElement(['Amazon', 'Netflix', 'Electricity', 'Starbucks']),
            'amount'   => fake()->randomFloat(2, -500, -5),
        ]);
    }

    /**
     * Recent transaction (last 7 days)
     */
    public function recent(): static
    {
        return $this->state(fn () => [
            'date' => fake()->dateTimeBetween('-7 days', 'now')->format('Y-m-d'),
        ]);
    }

    /**
     * Return a realistic name based on category
     */
    private function nameForCategory(string $category): string
    {
        return match ($category) {
            'Income'       => fake()->randomElement(['Salary', 'Freelance', 'Bonus', 'Consulting', 'Refund']),
            'Shopping'     => fake()->randomElement(['Amazon', 'Zara', 'H&M', 'IKEA', 'eBay']),
            'Subscription' => fake()->randomElement(['Netflix', 'Spotify', 'Apple TV', 'Disney+', 'YouTube Premium']),
            'Bills'        => fake()->randomElement(['Electricity', 'Water', 'Internet', 'Gas', 'Rent']),
            'Food'         => fake()->randomElement(['Starbucks', 'McDonald\'s', 'Uber Eats', 'Deliveroo', 'Pizza Hut']),
            'Transport'    => fake()->randomElement(['Uber', 'Taxi', 'Train', 'Bus', 'Fuel']),
            'Health'       => fake()->randomElement(['Pharmacy', 'Gym', 'Doctor', 'Dentist', 'Clinic']),
            default        => fake()->company(),
        };
    }

    /**
     * Return a realistic amount based on category
     * Income = positive, everything else = negative
     */
    private function amountForCategory(string $category): float
    {
        return match ($category) {
            'Income'       => fake()->randomFloat(2, 500, 5000),
            'Shopping'     => fake()->randomFloat(2, -500, -10),
            'Subscription' => fake()->randomFloat(2, -50, -5),
            'Bills'        => fake()->randomFloat(2, -300, -50),
            'Food'         => fake()->randomFloat(2, -80, -5),
            'Transport'    => fake()->randomFloat(2, -100, -5),
            'Health'       => fake()->randomFloat(2, -200, -20),
            default        => fake()->randomFloat(2, -100, 100),
        };
    }
}