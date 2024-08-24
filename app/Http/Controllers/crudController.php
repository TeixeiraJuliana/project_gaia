<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class crudController extends Controller
{
    public function create(){
        $product = "teste";

        return response()->json([
            'status' => true,
            'message' => "Product Created successfully!",
            'payload' => $product
        ], 200);
    }
}
