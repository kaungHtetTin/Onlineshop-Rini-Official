<?php

namespace Database\Seeders;

use App\Models\Location;
use App\Models\PosRegister;
use Illuminate\Database\Seeder;

class StoreOperationsSeeder extends Seeder
{
    public function run(): void
    {
        $warehouse = Location::query()->updateOrCreate(
            ['code' => 'MAIN-WH'],
            [
                'name' => 'Main Warehouse',
                'type' => 'warehouse',
                'timezone' => 'Asia/Yangon',
                'is_active' => true,
                'is_default_fulfillment' => true,
                'is_system' => true,
            ],
        );

        $store = Location::query()->updateOrCreate(
            ['code' => 'MAIN-STORE'],
            [
                'name' => 'Main Store',
                'type' => 'warehouse',
                'timezone' => 'Asia/Yangon',
                'is_active' => true,
                'is_default_fulfillment' => false,
                'is_system' => true,
            ],
        );

        PosRegister::query()->updateOrCreate(
            ['code' => 'POS-01'],
            [
                'location_id' => $store->id,
                'name' => 'Front Counter POS',
                'is_active' => true,
            ],
        );

        PosRegister::query()->updateOrCreate(
            ['code' => 'WH-POS-01'],
            [
                'location_id' => $warehouse->id,
                'name' => 'Warehouse POS',
                'is_active' => true,
            ],
        );
    }
}
