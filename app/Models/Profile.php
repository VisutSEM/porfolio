<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'badge_text',
        'brand_initials',
        'brand_name',
        'hero_greeting',
        'hero_name',
        'roles',
        'hero_bio',
        'hero_image',
        'availability_label',
        'availability_text',
        'quick_stats',
        'about_subtitle',
        'about_name',
        'about_image',
        'about_paragraphs',
        'personal_interest',
        'cv_highlights',
        'about_skills_summary',
        'cv_url',
        'email',
        'phone',
        'location',
        'map_embed_url',
        'social_links',
        'copyright_name',
    ];

    protected function casts(): array
    {
        return [
            'roles' => 'array',
            'quick_stats' => 'array',
            'about_paragraphs' => 'array',
            'cv_highlights' => 'array',
            'about_skills_summary' => 'array',
            'social_links' => 'array',
        ];
    }
}
