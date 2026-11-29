<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    /**
     * Display a listing of skills.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Skill::query()->orderBy('sort_order')->orderBy('id');

        if ($request->filled('category')) {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json($query->get());
    }

    /**
     * Store a newly created skill.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'in:frontend,backend,other'],
            'percentage' => ['required', 'integer', 'min:0', 'max:100'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
        ]);

        $skill = Skill::query()->create($validated);

        return response()->json($skill, 201);
    }

    /**
     * Update the specified skill.
     */
    public function update(Request $request, Skill $skill): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:100'],
            'category' => ['sometimes', 'string', 'in:frontend,backend,other'],
            'percentage' => ['sometimes', 'integer', 'min:0', 'max:100'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
        ]);

        $skill->update($validated);

        return response()->json($skill->fresh());
    }

    /**
     * Remove the specified skill.
     */
    public function destroy(Skill $skill): JsonResponse
    {
        $skill->delete();

        return response()->json(['message' => 'Skill deleted successfully.']);
    }
}
