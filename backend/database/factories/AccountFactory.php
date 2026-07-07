<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class AccountFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'type'    => fake()->randomElement([
                'Checking Account',
                'Savings Account',
                'Business Account',
            ]),
            'number'  => '**** ' . fake()->numerify('####'),
            'balance' => fake()->randomFloat(2, 500, 50000),
            'status'  => fake()->randomElement(['Active', 'Frozen']),
        ];
    }

    /**
     * Active account state
     */
    public function active(): static
    {
        return $this->state(fn () => [
            'status' => 'Active',
        ]);
    }

    /**
     * Frozen account state
     */
    public function frozen(): static
    {
        return $this->state(fn () => [
            'status' => 'Frozen',
        ]);
    }

    /**
     * Checking account state
     */
    public function checking(): static
    {
        return $this->state(fn () => [
            'type' => 'Checking Account',
        ]);
    }

    /**
     * Savings account state
     */
    public function savings(): static
    {
        return $this->state(fn () => [
            'type'    => 'Savings Account',
            'balance' => fake()->randomFloat(2, 5000, 100000),
        ]);
    }

    /**
     * Business account state
     */
    public function business(): static
    {
        return $this->state(fn () => [
            'type'    => 'Business Account',
            'balance' => fake()->randomFloat(2, 10000, 200000),
        ]);
    }
}