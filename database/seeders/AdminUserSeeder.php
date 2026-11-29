<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    /**
     * Create the admin login from config('site.admin'), or reset its password.
     *
     * The website has no public sign-up, so every user is an admin: there is
     * no admin flag to set. Running it again for the same email updates that
     * user instead of creating a second one.
     */
    public function run(): void
    {
        $email = config('site.admin.email');
        $password = config('site.admin.password');

        if (! $email || ! $password) {
            throw new RuntimeException('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding the admin user.');
        }

        $admin = User::firstOrNew(['email' => $email]);
        $admin->forceFill([
            'name' => config('site.admin.name'),
            'password' => $password, // hashed by the User model's cast
            'email_verified_at' => $admin->email_verified_at ?? now(),
        ])->save();
    }
}
