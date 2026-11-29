<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    private const TITLE_ALIASES = [
        'ACLEDA UI Clone' => ['ACELEDA-UI'],
        'Recipe Admin' => ['Web Admin'],
        'Recipe Web' => ['Web Admin'],
        'Librarian Web Admin' => ['Web Admin'],
    ];

    protected $fillable = [
        'title',
        'description',
        'image',
        'technologies',
        'demo_link',
        'repo_link',
        'category',
        'sort_order',
        'is_featured',
        'is_contribution',
    ];

    protected function casts(): array
    {
        return [
            'technologies' => 'array',
            'is_featured' => 'boolean',
            'is_contribution' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Automatically prefer a matching image in frontend/public/assets/images/projects by title.
     */
    protected function image(): Attribute
    {
        return Attribute::get(function (?string $value): string {
            $fallback = $value ?: '/assets/images/projects/project-1.jpg';
            $title = (string) ($this->attributes['title'] ?? '');

            if ($title === '') {
                return $fallback;
            }

            return self::findAssetImageByTitle($title) ?? $fallback;
        });
    }

    public static function findAssetImageByTitle(string $title): ?string
    {
        $dir = base_path('../frontend/public/assets/images/projects');
        if (!is_dir($dir)) {
            return null;
        }

        $normalize = static fn (string $text): string => strtolower((string) preg_replace('/[^a-z0-9]+/i', '', $text));
        $candidates = array_map($normalize, array_merge([$title], self::TITLE_ALIASES[$title] ?? []));
        $files = array_values(array_filter(scandir($dir) ?: [], static fn (string $f): bool => $f !== '.' && $f !== '..'));

        foreach ($files as $file) {
            $baseName = pathinfo($file, PATHINFO_FILENAME);
            if (in_array($normalize($baseName), $candidates, true)) {
                return '/assets/images/projects/' . $file;
            }
        }

        return null;
    }
}
