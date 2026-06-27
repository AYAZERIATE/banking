<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CardsController extends Controller
{
   
    public function index()
    {
        $cards = [
            [
                'id'     => 1,
                'type'   => 'Visa',
                'holder' => 'Aya Zeriate',
                'number' => '**** **** **** 4589',
                'expiry' => '12/29',
                'status' => 'Active',
                'limit'  => 5000,
                'spent'  => 1243.50,
            ],
            [
                'id'     => 2,
                'type'   => 'MasterCard',
                'holder' => 'Aya Zeriate',
                'number' => '**** **** **** 7812',
                'expiry' => '08/28',
                'status' => 'Frozen',
                'limit'  => 3000,
                'spent'  => 890.00,
            ],
            [
                'id'     => 3,
                'type'   => 'Visa',
                'holder' => 'Aya Zeriate',
                'number' => '**** **** **** 9635',
                'expiry' => '03/27',
                'status' => 'Active',
                'limit'  => 8000,
                'spent'  => 4120.75,
            ],
        ];

        return response()->json([
            'data'    => $cards,
            'count'   => count($cards),
            'message' => 'Cards retrieved successfully',
        ]);
    }

    
    public function show($id)
    {
        $cards = $this->index()->getData(true)['data'];

        $card = collect($cards)->firstWhere('id', (int) $id);

        if (!$card) {
            return response()->json([
                'message' => 'Card not found',
            ], 404);
        }

        return response()->json([
            'data'    => $card,
            'message' => 'Card retrieved successfully',
        ]);
    }

    
    public function freeze($id)
    {

        return response()->json([
            'message' => "Card {$id} status toggled successfully",
        ]);
    }
}