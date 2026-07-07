<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class CardFactory extends Factory
{
    public function definition(): array
    {
        $limit = fake()->randomElement([1000, 2000, 3000, 5000, 8000, 10000]);

        return [
            'user_id' => User::factory(),
            'type'    => fake()->randomElement(['Visa', 'MasterCard']),
            'holder'  => fake()->name(),
            'number'  => '**** **** **** ' . fake()->numerify('####'),
            'expiry'  => fake()->numerify('##/##'),
            'status'  => fake()->randomElement(['Active', 'Frozen']),
            'limit'   => $limit,
            'spent'   => fake()->randomFloat(2, 0, $limit * 0.9),
        ];
    }

    /**
     * Active card state
     */
    public function active(): static
    {
        return $this->state(fn () => [
            'status' => 'Active',
        ]);
    }

    /**
     * Frozen card state
     */
    public function frozen(): static
    {
        return $this->state(fn () => [
            'status' => 'Frozen',
        ]);
    }

    /**
     * Visa card state
     */
    public function visa(): static
    {
        return $this->state(fn () => [
            'type' => 'Visa',
        ]);
    }

    /**
     * MasterCard state
     */
    public function mastercard(): static
    {
        return $this->state(fn () => [
            'type' => 'MasterCard',
        ]);
    }

    /**
     * Near limit state (over 80% spent — triggers danger UI)
     */
    public function nearLimit(): static
    {
        return $this->state(function (array $attributes) {
            $limit = $attributes['limit'] ?? 5000;
            return [
                'spent' => fake()->randomFloat(2, $limit * 0.85, $limit),
            ];
        });
    }
}