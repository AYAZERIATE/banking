<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    
    public function index()
    {
        $transactions = Transaction::latest()->get();

        return response()->json([
            'data'    => $transactions,
            'count'   => $transactions->count(),
            'message' => 'Transactions retrieved successfully',
        ]);
    }

    
    public function show($id)
    {
        $transaction = Transaction::findOrFail($id);

        return response()->json([
            'data'    => $transaction,
            'message' => 'Transaction retrieved successfully',
        ]);
    }

   
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'category' => 'required|string|max:100',
            'amount'   => 'required|numeric',
            'date'     => 'required|date',
        ]);

        $transaction = Transaction::create($validated);

        return response()->json([
            'data'    => $transaction,
            'message' => 'Transaction created successfully',
        ], 201);
    }

    
    public function update(Request $request, $id)
    {
        $transaction = Transaction::findOrFail($id);

        $validated = $request->validate([
            'name'     => 'sometimes|string|max:255',
            'category' => 'sometimes|string|max:100',
            'amount'   => 'sometimes|numeric',
            'date'     => 'sometimes|date',
        ]);

        $transaction->update($validated);

        return response()->json([
            'data'    => $transaction,
            'message' => 'Transaction updated successfully',
        ]);
    }

    
    public function destroy($id)
    {
        $transaction = Transaction::findOrFail($id);
        $transaction->delete();

        return response()->json([
            'message' => 'Transaction deleted successfully',
        ]);
    }
}