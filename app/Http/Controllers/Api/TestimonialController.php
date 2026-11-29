<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    /**
     * Display a listing of visitor testimonials (newest first).
     */
    public function index(): JsonResponse
    {
        return response()->json(
            Testimonial::query()->orderByDesc('id')->get()
        );
    }

    /**
     * Store a newly submitted visitor comment/testimonial without authentication.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'role' => ['nullable', 'string', 'max:120'],
            'testimonial' => ['required', 'string', 'min:2', 'max:2000'],
            'image' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
        ]);

        $testimonial = Testimonial::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role' => filled($validated['role'] ?? null) ? trim((string) $validated['role']) : 'អ្នកទស្សនា',
            'testimonial' => $validated['testimonial'],
            'image' => $validated['image'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return response()->json([
            'message' => 'អរគុណសម្រាប់ការផ្តល់មតិយោបល់!',
            'data' => $testimonial,
        ], 201);
    }

    /**
     * Update the specified testimonial.
     */
    public function update(Request $request, Testimonial $testimonial): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'email', 'max:255'],
            'role' => ['nullable', 'string', 'max:120'],
            'testimonial' => ['sometimes', 'string', 'min:2', 'max:2000'],
            'image' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
        ]);

        $testimonial->update($validated);

        return response()->json($testimonial->fresh());
    }

    /**
     * Remove the specified testimonial.
     */
    public function destroy(Testimonial $testimonial): JsonResponse
    {
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted successfully.']);
    }
}
