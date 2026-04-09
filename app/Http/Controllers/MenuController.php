<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\MenuItem;

class MenuController extends Controller
{
    public function getMenuItems()
    {
        $menuItems = MenuItem::where('is_active', true)
            ->orderBy('sort_order')
            ->get(['title', 'url', 'icon']);

        return response()->json($menuItems);
    }
}
