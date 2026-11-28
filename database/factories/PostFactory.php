<?php

namespace Database\Factories;

use App\Models\Post;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Post>
 */
class PostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(6),
            'body' => fake()->paragraphs(3, true),
            'thumbnail_path' => 'posts/'.fake()->uuid().'.jpg',
        ];
    }

    /**
     * The post the website draws attention to.
     */
    public function highlighted(): static
    {
        return $this->state(fn (): array => ['is_highlighted' => true]);
    }
}
