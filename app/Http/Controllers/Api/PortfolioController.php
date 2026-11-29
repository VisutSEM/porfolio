<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PortfolioController extends Controller
{
    /**
     * Return all public portfolio sections in one payload.
     */
    public function index(): JsonResponse
    {
        $profile = Profile::query()->first();
        $projects = Project::query()->orderBy('sort_order')->orderBy('id')->get();
        $skills = Skill::query()->orderBy('sort_order')->orderBy('id')->get();
        $testimonials = Testimonial::query()->orderByDesc('id')->get();

        return response()->json([
            'profile' => $profile,
            'projects' => $projects,
            'skills' => [
                'frontend' => $skills->where('category', 'frontend')->values(),
                'backend' => $skills->where('category', 'backend')->values(),
                'other' => $skills->where('category', 'other')->values(),
                'all' => $skills->values(),
            ],
            'testimonials' => $testimonials,
        ]);
    }

    /**
     * Return the portfolio profile.
     */
    public function profile(): JsonResponse
    {
        $profile = Profile::query()->firstOrFail();

        return response()->json($profile);
    }

    /**
     * Update the portfolio profile without authentication.
     */
    public function updateProfile(Request $request): JsonResponse
    {
        $profile = Profile::query()->firstOrFail();

        $validated = $request->validate([
            'badge_text' => ['sometimes', 'string', 'max:255'],
            'brand_initials' => ['sometimes', 'string', 'max:10'],
            'brand_name' => ['sometimes', 'string', 'max:255'],
            'hero_greeting' => ['sometimes', 'string', 'max:255'],
            'hero_name' => ['sometimes', 'string', 'max:255'],
            'roles' => ['sometimes', 'array'],
            'roles.*' => ['string', 'max:255'],
            'hero_bio' => ['sometimes', 'string'],
            'hero_image' => ['sometimes', 'string', 'max:500'],
            'availability_label' => ['sometimes', 'string', 'max:255'],
            'availability_text' => ['sometimes', 'string', 'max:500'],
            'quick_stats' => ['sometimes', 'array'],
            'about_subtitle' => ['sometimes', 'string'],
            'about_name' => ['sometimes', 'string', 'max:255'],
            'about_image' => ['sometimes', 'string', 'max:500'],
            'about_paragraphs' => ['sometimes', 'array'],
            'personal_interest' => ['sometimes', 'string'],
            'cv_highlights' => ['sometimes', 'array'],
            'about_skills_summary' => ['sometimes', 'array'],
            'cv_url' => ['sometimes', 'string', 'max:500'],
            'email' => ['sometimes', 'email', 'max:255'],
            'phone' => ['sometimes', 'string', 'max:100'],
            'location' => ['sometimes', 'string', 'max:255'],
            'map_embed_url' => ['nullable', 'string'],
            'social_links' => ['sometimes', 'array'],
            'copyright_name' => ['sometimes', 'string', 'max:255'],
        ]);

        $profile->update($validated);

        return response()->json($profile->fresh());
    }
}
