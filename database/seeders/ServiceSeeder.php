<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'name' => 'Medical Emergency',
                'slug' => 'medical-emergency',
                'description' => 'Doctors, nurses, ambulance services for medical emergencies',
                'icon' => 'fas fa-heartbeat',
                'color' => 'danger',
                'base_price' => 50.00,
                'active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Mechanical Repair',
                'slug' => 'mechanical-repair',
                'description' => 'Car repair, tire change, towing services',
                'icon' => 'fas fa-wrench',
                'color' => 'warning',
                'base_price' => 30.00,
                'active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Home Services',
                'slug' => 'home-services',
                'description' => 'Plumber, electrician, locksmith services',
                'icon' => 'fas fa-home',
                'color' => 'info',
                'base_price' => 40.00,
                'active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Technical Support',
                'slug' => 'technical-support',
                'description' => 'IT support, internet issues, computer repair',
                'icon' => 'fas fa-laptop',
                'color' => 'primary',
                'base_price' => 35.00,
                'active' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Transportation',
                'slug' => 'transportation',
                'description' => 'Emergency rides, delivery services',
                'icon' => 'fas fa-car',
                'color' => 'success',
                'base_price' => 25.00,
                'active' => true,
                'sort_order' => 5,
            ],
            [
                'name' => 'Other Services',
                'slug' => 'other-services',
                'description' => 'Custom emergency services',
                'icon' => 'fas fa-ellipsis-h',
                'color' => 'secondary',
                'base_price' => null,
                'active' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($services as $service) {
            \App\Models\Service::create($service);
        }
    }
}
