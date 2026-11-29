<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Models\Project;
use Illuminate\Http\Client\Pool;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class GitHubController extends Controller
{
    private const IGNORED_BOILERPLATE_LANGUAGES = [
        'CMake',
        'Batchfile',
        'Objective-C',
        'Ruby',
        'C',
        'PowerShell',
    ];

    private const LANGUAGE_COLORS = [
        'Dart' => '#00B4AB',
        'TypeScript' => '#3178C6',
        'PHP' => '#777BB4',
        'HTML' => '#E34C26',
        'Vue' => '#41B883',
        'Blade' => '#F7523F',
        'CSS' => '#563D7C',
        'JavaScript' => '#F1E05A',
        'Rust' => '#DEA584',
        'Python' => '#3572A5',
        'C++' => '#F34B7D',
        'Swift' => '#F05138',
        'Kotlin' => '#A97BFF',
        'Dockerfile' => '#384D54',
    ];
    /**
     * Fetch and parse the public GitHub contribution calendar for the portfolio owner.
     */
    public function contributions(Request $request): JsonResponse
    {
        $yearParam = $request->query('year', 'last');
        $year = is_string($yearParam) && preg_match('/^(last|20\d{2})$/', $yearParam)
            ? $yearParam
            : 'last';

        $username = $this->resolveUsername();
        $currentYear = (int) date('Y');
        $availableYears = array_values(array_unique([$currentYear, $currentYear - 1, $currentYear - 2]));

        $cacheKey = "github_contributions_{$username}_{$year}";

        $data = Cache::remember($cacheKey, now()->addMinutes(30), function () use ($username, $year) {
            return $this->fetchFromGitHub($username, $year);
        });

        return response()->json([
            'username' => $username,
            'year' => $year,
            'years' => $availableYears,
            'total' => $data['total'],
            'label' => $data['label'],
            'days' => $data['days'],
        ]);
    }

    /**
     * Analyze language and technology usage across the owner's GitHub repositories.
     */
    public function techStack(): JsonResponse
    {
        $username = $this->resolveUsername();
        $cacheKey = "github_tech_stack_{$username}";

        $data = Cache::remember($cacheKey, now()->addHours(6), function () use ($username) {
            return $this->analyzeTechStack($username);
        });

        return response()->json($data);
    }

    /**
     * @return array<string, mixed>
     */
    private function analyzeTechStack(string $username): array
    {
        $repos = [];

        try {
            $response = Http::withHeaders([
                'User-Agent' => 'Visut-Portfolio-App',
                'Accept' => 'application/vnd.github+json',
            ])->timeout(10)->get("https://api.github.com/users/{$username}/repos", [
                'type' => 'all',
                'per_page' => 100,
                'sort' => 'updated',
            ]);

            if ($response->successful() && is_array($response->json())) {
                $repos = array_values(array_filter(
                    $response->json(),
                    static fn (array $repo): bool => empty($repo['fork'])
                ));
            }
        } catch (\Throwable) {
            $repos = [];
        }

        $languageBytes = [];
        $languageRepoCounts = [];

        if (count($repos) > 0) {
            $languageUrls = [];
            foreach ($repos as $index => $repo) {
                if (!empty($repo['languages_url'])) {
                    $languageUrls[$index] = $repo['languages_url'];
                }
            }

            $responses = [];
            if (count($languageUrls) > 0) {
                try {
                    $responses = Http::pool(function (Pool $pool) use ($languageUrls) {
                        $requests = [];
                        foreach ($languageUrls as $index => $url) {
                            $requests[$index] = $pool->as((string) $index)
                                ->withHeaders([
                                    'User-Agent' => 'Visut-Portfolio-App',
                                    'Accept' => 'application/vnd.github+json',
                                ])
                                ->timeout(8)
                                ->get($url);
                        }

                        return $requests;
                    });
                } catch (\Throwable) {
                    $responses = [];
                }
            }

            foreach ($repos as $index => $repo) {
                $langData = null;
                $res = $responses[(string) $index] ?? null;

                if ($res instanceof \Illuminate\Http\Client\Response && $res->successful()) {
                    $decoded = $res->json();
                    if (is_array($decoded) && count($decoded) > 0) {
                        $langData = $decoded;
                    }
                }

                if ($langData !== null) {
                    foreach ($langData as $lang => $bytes) {
                        if (in_array($lang, self::IGNORED_BOILERPLATE_LANGUAGES, true)) {
                            continue;
                        }
                        $languageBytes[$lang] = ($languageBytes[$lang] ?? 0) + (int) $bytes;
                        $languageRepoCounts[$lang] = ($languageRepoCounts[$lang] ?? 0) + 1;
                    }
                } elseif (!empty($repo['language']) && !in_array($repo['language'], self::IGNORED_BOILERPLATE_LANGUAGES, true)) {
                    $lang = (string) $repo['language'];
                    $languageBytes[$lang] = ($languageBytes[$lang] ?? 0) + 1;
                    $languageRepoCounts[$lang] = ($languageRepoCounts[$lang] ?? 0) + 1;
                }
            }
        }

        arsort($languageBytes);
        $totalBytes = max(1, array_sum($languageBytes));

        $languages = [];
        foreach (array_slice($languageBytes, 0, 8, true) as $name => $bytes) {
            $languages[] = [
                'name' => $name,
                'bytes' => $bytes,
                'percentage' => round(($bytes / $totalBytes) * 100, 1),
                'repos_count' => $languageRepoCounts[$name] ?? 0,
                'color' => self::LANGUAGE_COLORS[$name] ?? '#00897B',
            ];
        }

        // Aggregate technologies/frameworks from tracked GitHub projects in SQLite
        $techCounts = [];
        $projects = Project::query()->get(['technologies']);
        foreach ($projects as $project) {
            foreach ($project->technologies ?? [] as $tech) {
                $clean = trim((string) $tech);
                if ($clean === '' || strcasecmp($clean, 'Team Project') === 0) {
                    continue;
                }
                $techCounts[$clean] = ($techCounts[$clean] ?? 0) + 1;
            }
        }

        arsort($techCounts);
        $projectCount = max(1, $projects->count());
        $technologies = [];
        foreach (array_slice($techCounts, 0, 10, true) as $name => $count) {
            $technologies[] = [
                'name' => $name,
                'count' => $count,
                'percentage' => round(($count / $projectCount) * 100, 1),
            ];
        }

        return [
            'username' => $username,
            'repos_analyzed' => count($repos),
            'projects_analyzed' => $projects->count(),
            'top_language' => $languages[0]['name'] ?? ($technologies[0]['name'] ?? 'Dart'),
            'languages' => $languages,
            'technologies' => $technologies,
        ];
    }

    private function resolveUsername(): string
    {
        $profile = Profile::query()->first();
        $githubUrl = $profile?->social_links['github'] ?? 'https://github.com/VisutSEM';

        if (preg_match('~github\.com/([^/?#]+)~i', (string) $githubUrl, $matches)) {
            return $matches[1];
        }

        return 'VisutSEM';
    }

    /**
     * @return array{total: int, label: string, days: array<int, array{date: string, count: int, level: int, tooltip: string}>}
     */
    private function fetchFromGitHub(string $username, string $year): array
    {
        $url = "https://github.com/users/{$username}/contributions";
        if ($year !== 'last') {
            $url .= "?from={$year}-01-01&to={$year}-12-31";
        }

        try {
            $response = Http::withHeaders([
                'User-Agent' => 'Visut-Portfolio-App',
                'Accept' => 'text/html',
            ])->timeout(10)->get($url);

            if (!$response->successful()) {
                return $this->emptyPayload($year);
            }

            return $this->parseContributionsHtml($response->body(), $year);
        } catch (\Throwable) {
            return $this->emptyPayload($year);
        }
    }

    /**
     * @return array{total: int, label: string, days: array<int, array{date: string, count: int, level: int, tooltip: string}>}
     */
    private function parseContributionsHtml(string $html, string $year): array
    {
        $total = 0;
        $label = $year === 'last' ? '0 contributions in the last year' : "0 contributions in {$year}";

        if (preg_match('/<h2[^>]*id="js-contribution-activity-description"[^>]*>(.*?)<\/h2>/s', $html, $headingMatch)) {
            $cleanHeading = trim(preg_replace('/\s+/', ' ', strip_tags($headingMatch[1])) ?? '');
            if ($cleanHeading !== '') {
                $label = $cleanHeading;
            }
            if (preg_match('/([\d,]+)/', $cleanHeading, $numMatch)) {
                $total = (int) str_replace(',', '', $numMatch[1]);
            }
        }

        $tooltipsById = [];
        if (preg_match_all('/<tool-tip[^>]*for="([^"]+)"[^>]*>(.*?)<\/tool-tip>/s', $html, $tipMatches, PREG_SET_ORDER)) {
            foreach ($tipMatches as $tipMatch) {
                $tooltipsById[$tipMatch[1]] = trim(preg_replace('/\s+/', ' ', strip_tags($tipMatch[2])) ?? '');
            }
        }

        $days = [];
        if (preg_match_all('/<td\b([^>]*\bdata-date="([^"]+)"[^>]*)>/s', $html, $cellMatches, PREG_SET_ORDER)) {
            foreach ($cellMatches as $cellMatch) {
                $attrs = $cellMatch[1];
                $date = $cellMatch[2];

                $level = 0;
                if (preg_match('/\bdata-level="(\d+)"/', $attrs, $levelMatch)) {
                    $level = (int) $levelMatch[1];
                }

                $cellId = null;
                if (preg_match('/\bid="([^"]+)"/', $attrs, $idMatch)) {
                    $cellId = $idMatch[1];
                }

                $tooltip = $cellId && isset($tooltipsById[$cellId]) ? $tooltipsById[$cellId] : "No contributions on {$date}";
                $count = 0;
                if (preg_match('/^([\d,]+)\s+contribution/i', $tooltip, $countMatch)) {
                    $count = (int) str_replace(',', '', $countMatch[1]);
                }

                $days[] = [
                    'date' => $date,
                    'count' => $count,
                    'level' => $level,
                    'tooltip' => $tooltip,
                ];
            }
        }

        usort($days, fn (array $a, array $b) => strcmp($a['date'], $b['date']));

        return [
            'total' => $total,
            'label' => $label,
            'days' => $days,
        ];
    }

    /**
     * @return array{total: int, label: string, days: array<int, array{date: string, count: int, level: int, tooltip: string}>}
     */
    private function emptyPayload(string $year): array
    {
        return [
            'total' => 0,
            'label' => $year === 'last' ? 'Contributions unavailable' : "Contributions unavailable for {$year}",
            'days' => [],
        ];
    }
}
