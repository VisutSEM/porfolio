<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * Display a listing of projects.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Project::query()->orderBy('sort_order')->orderBy('id');

        if ($request->filled('category') && $request->string('category')->toString() !== 'all') {
            $category = $request->string('category')->toString();
            if ($category === 'contributed') {
                $query->where('is_contribution', true);
            } else {
                $query->where('category', $category);
            }
        }

        if ($request->boolean('contributed')) {
            $query->where('is_contribution', true);
        }

        return response()->json($query->get());
    }

    /**
     * Store a newly created project.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'image' => ['required', 'string', 'max:500'],
            'technologies' => ['required', 'array', 'min:1'],
            'technologies.*' => ['string', 'max:100'],
            'demo_link' => ['nullable', 'string', 'max:500'],
            'repo_link' => ['nullable', 'string', 'max:500'],
            'category' => ['required', 'string', 'in:web,mobile,backend,tool,other'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_contribution' => ['sometimes', 'boolean'],
        ]);

        $project = Project::query()->create($validated);

        return response()->json($project, 201);
    }

    /**
     * Display the specified project.
     */
    public function show(Project $project): JsonResponse
    {
        return response()->json($project);
    }

    /**
     * Update the specified project.
     */
    public function update(Request $request, Project $project): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'string', 'max:255'],
            'description' => ['sometimes', 'string'],
            'image' => ['sometimes', 'string', 'max:500'],
            'technologies' => ['sometimes', 'array', 'min:1'],
            'technologies.*' => ['string', 'max:100'],
            'demo_link' => ['nullable', 'string', 'max:500'],
            'repo_link' => ['nullable', 'string', 'max:500'],
            'category' => ['sometimes', 'string', 'in:web,mobile,backend,tool,other'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_contribution' => ['sometimes', 'boolean'],
        ]);

        $project->update($validated);

        return response()->json($project->fresh());
    }

    /**
     * Remove the specified project.
     */
    public function destroy(Project $project): JsonResponse
    {
        $project->delete();

        return response()->json(['message' => 'Project deleted successfully.']);
    }
}
