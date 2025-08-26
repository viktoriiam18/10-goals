<?php

namespace App\Http\Controllers;

use App\Models\Goal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;


class GoalController extends Controller
{
    // Store a new goal
    public function store(Request $request)
    {
        $request->validate([
            'text' => 'required|string',
            'date' => 'required|date',
            'user_id' => 'required|exists:users,id'
        ]);

        $goal = Goal::create($request->all());

        return response()->json($goal, 201);
    }

    // Retrieve all goals
    public function index()
    {
        return response()->json(Goal::all());
    }

    // Retrieve a specific goal
    public function show(Goal $goal)
    {
        return response()->json($goal);
    }

    // Update a specific goal
    public function update(Request $request, Goal $goal)
    {
        $request->validate([
            'text' => 'sometimes|string',
            'date' => 'sometimes|date'
        ]);

        $goal->update($request->all());

        return response()->json($goal);
    }

    // Delete a specific goal
    public function destroy(Goal $goal)
    {
        $goal->delete();

        return response()->json(null, 204);
    }

    public function storeMultiple(Request $request)
    {
        Log::info('trying to store multiple goals');

        $request->validate([
            'goals' => 'required|array',
            'goals.*.text' => 'required|string',
        ]);

        Log::info('validated request', ['goals' => $request->goals]);

        $user = Auth::user(); // Using Auth facade to retrieve the authenticated user

        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        $goals = collect($request->goals)->map(function ($goal) use ($user) {
            return new Goal([
                'text' => $goal['text'],
                'user_id' => $user->id
            ]);
        });

        $user->goals()->saveMany($goals);

        return response()->json(['message' => 'Goals saved successfully!'], 201);
    }

    public function getTodayGoals(Request $request)
    {
        Log::info('I am here');
        $user = Auth::user();

        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        $todayGoals = Goal::where('user_id', $user->id)
            ->whereDate('created_at', now()->toDateString())
            ->get();

        return response()->json(['goals' => $todayGoals], 200);
    }

    // app/Http/Controllers/GoalController.php

    public function getGoalsByDate(Request $request)
    {
        $request->validate([
            'date' => 'required|date',
        ]);

        $date = $request->input('date');
        $user = Auth::user(); // Assuming you want to get goals for the authenticated user

        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        $goals = Goal::where('user_id', $user->id)
            ->whereDate('created_at', $date)
            ->get();

        return response()->json(['goals' => $goals], 200);
    }

}

