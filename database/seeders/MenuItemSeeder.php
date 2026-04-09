<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\MenuItem;

class MenuItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $menuItems = [
            [
                'title' => 'Home',
                'url' => '/',
                'icon' => 'fas fa-home',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Services',
                'url' => '#services',
                'icon' => 'fas fa-concierge-bell',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Find Workers',
                'url' => '/find-workers',
                'icon' => 'fas fa-search',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ];

        foreach ($menuItems as $item) {
            MenuItem::create($item);
        }
    }
}
