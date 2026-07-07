<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name'       => fake()->name(),
            'email'      => fake()->unique()->safeEmail(),
            'password'   => Hash::make('password123'),
           
            'department' => fake()->randomElement([
                'Finance',
                'Engineering',
                'Operations',
                'Risk & Compliance',
                'Customer Success',
            ]),
            'avatar'         => null,
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Create a verified admin user
     */
    public function admin(): static
    {
        return $this->state(fn () => [
            'role' => 'admin',
        ]);
    }

    /**
     * Create a specific user (Aya)
     */
    public function aya(): static
    {
        return $this->state(fn () => [
            'name'  => 'Aya Zeriate',
            'email' => 'aya@bankapp.com',
        ]);
    }
}