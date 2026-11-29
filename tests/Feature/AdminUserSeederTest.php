<?php

use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Illuminate\Support\Facades\Hash;

beforeEach(function () {
    config([
        'site.admin.name' => 'Saint Matthew Merchant',
        'site.admin.email' => 'admin@example.com',
        'site.admin.password' => 'a-long-test-password',
    ]);
});

test('it creates a verified admin with the configured password', function () {
    $this->seed(AdminUserSeeder::class);

    $admin = User::sole();

    expect($admin->email)->toBe('admin@example.com')
        ->and($admin->name)->toBe('Saint Matthew Merchant')
        ->and($admin->email_verified_at)->not->toBeNull()
        ->and($admin->password)->not->toBe('a-long-test-password')
        ->and(Hash::check('a-long-test-password', $admin->password))->toBeTrue();
});

test('running it again for an existing email resets the password without a duplicate', function () {
    $user = User::factory()->unverified()->create(['email' => 'admin@example.com']);

    $this->seed(AdminUserSeeder::class);
    $this->seed(AdminUserSeeder::class);

    $user->refresh();

    expect(User::count())->toBe(1)
        ->and($user->email_verified_at)->not->toBeNull()
        ->and(Hash::check('a-long-test-password', $user->password))->toBeTrue();
});

test('it throws when the email or password is missing', function (string $missingKey) {
    config(["site.admin.{$missingKey}" => null]);

    expect(fn () => $this->seed(AdminUserSeeder::class))
        ->toThrow(RuntimeException::class, 'Set ADMIN_EMAIL and ADMIN_PASSWORD');

    expect(User::count())->toBe(0);
})->with(['email', 'password']);
