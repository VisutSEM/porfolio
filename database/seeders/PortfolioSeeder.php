<?php

namespace Database\Seeders;

use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Seed the portfolio database with initial frontend content.
     */
    public function run(): void
    {
        Profile::query()->updateOrCreate(
            ['id' => 1],
            [
                'badge_text' => 'Portfolio 2026',
                'brand_initials' => 'VS',
                'brand_name' => 'វិសុត SEM',
                'hero_greeting' => 'សូមស្វាគមន៍មកកាន់គេហទំព័ររបស់ខ្ញុំ',
                'hero_name' => 'វិសុត SEM',
                'roles' => [
                    'អ្នកអភិវឌ្ឍន៍កម្មវិធី',
                    'អ្នករចនា UI/UX',
                    'អ្នកសរសេរកូដ',
                ],
                'hero_bio' => 'ខ្ញុំបង្កើតបទពិសោធន៍ឌីជីថលដែលស្អាត មានប្រយោជន៍ និងងាយប្រើ, ដោយផ្តោតលើ mobile development, web apps និង UI ដែលមានអត្តសញ្ញាណច្បាស់។',
                'hero_image' => '/assets/images/profile/profile.jpg',
                'availability_label' => 'Available for projects',
                'availability_text' => 'Open to internships, freelance work, and collaboration.',
                'quick_stats' => [
                    ['value' => '4+', 'label' => 'ឆ្នាំសិក្សា និងអនុវត្ត'],
                    ['value' => '10+', 'label' => 'បច្ចេកវិទ្យាដែលប្រើប្រាស់'],
                    ['value' => '100%', 'label' => 'ផ្តោតលើគុណភាព'],
                ],
                'about_subtitle' => 'ខ្ញុំជាសិស្សផ្នែក Software Development ដែលកំពុងបង្កើតជំនាញលើ mobile, web និង backend ដោយចូលចិត្តបំលែងគំនិតឲ្យក្លាយជាផលិតផលដែលប្រើបានពិត។',
                'about_name' => 'សេម​ វិសុត',
                'about_image' => '/assets/images/profile/profile.jpg',
                'about_paragraphs' => [
                    'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ junior ដែលមានចំណាប់អារម្មណ៍ខ្លាំងលើ mobile development និងការបង្កើតកម្មវិធីមានប្រយោជន៍។ ខ្ញុំធ្វើការជាមួយ Flutter, Laravel, PHP, និងបច្ចេកវិទ្យាទំនើបៗផ្សេងទៀត។',
                    'បច្ចុប្បន្ន ខ្ញុំកំពុងសិក្សាថ្នាក់បរិញ្ញាបត្រផ្នែក Software Development នៅសាកលវិទ្យាល័យន័រតុន ហើយកំពុងបង្កើតជំនាញបន្ថែមក្នុង database, version control, និង application development។',
                ],
                'personal_interest' => 'ខ្ញុំចូលចិត្តសរសេរកូដ បង្កើតអ្វីថ្មីៗ និងរៀនបច្ចេកវិទ្យាដែលអាចជួយ បង្កើតផលិតផលមានគុណភាព។',
                'cv_highlights' => [
                    [
                        'title' => 'Objective',
                        'description' => 'Motivated junior programmer focused on mobile development and building useful apps.',
                    ],
                    [
                        'title' => 'Education',
                        'description' => 'Bachelor of Software Development at Norton University, 3rd year student.',
                    ],
                    [
                        'title' => 'Experience',
                        'description' => 'Worked on Flutter, Laravel, PHP, freelance design, and customer service roles.',
                    ],
                    [
                        'title' => 'Languages',
                        'description' => 'Khmer native, English intermediate.',
                    ],
                ],
                'about_skills_summary' => [
                    ['name' => 'Flutter', 'level' => 'Framework'],
                    ['name' => 'Laravel', 'level' => 'Framework'],
                    ['name' => 'PHP', 'level' => 'Programming'],
                    ['name' => 'Java', 'level' => 'Programming'],
                    ['name' => 'Dart', 'level' => 'Programming'],
                    ['name' => 'MySQL', 'level' => 'Database'],
                    ['name' => 'Git / GitHub', 'level' => 'Version control'],
                    ['name' => 'Windows / macOS', 'level' => 'Operating systems'],
                ],
                'cv_url' => '/myCV.pdf',
                'email' => 'svisut123@gmail.com',
                'phone' => '+855 92 520 833',
                'location' => 'ភ្នំពេញ, កម្ពុជា',
                'map_embed_url' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.40247464437!2d104.86030422959547!3d11.578312045673613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1682105283842!5m2!1sen!2skh',
                'social_links' => [
                    'github' => 'https://github.com/VisutSEM',
                    'linkedin' => 'https://www.linkedin.com/in/sem-visut-3960b3275?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
                    'twitter' => 'https://x.com/thesut4u?s=21',
                ],
                'copyright_name' => 'វិសុត​កូដ',
            ]
        );

        $projects = [
            // Featured across categories
            [
                'title' => 'Derleng App',
                'description' => 'កម្មវិធីទូរស័ព្ទសម្រាប់ស្វែងរកទីតាំងកម្សាន្ត និងទេសចរណ៍ បង្កើតដោយ Flutter។',
                'image' => $this->resolveProjectImage('Derleng App', '/assets/images/projects/Derleng App.jpg'),
                'technologies' => ['Flutter', 'Dart', 'Mobile'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/derleng-app',
                'category' => 'mobile',
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => 'V-Tube',
                'description' => 'គេហទំព័រវីដេអូទំនើប បង្កើតដោយ Next.js និង TypeScript ជាមួយការរចនា UI ស្អាត។',
                'image' => $this->resolveProjectImage('V-Tube', '/assets/images/projects/V-Tube.jpg'),
                'technologies' => ['Next.js', 'TypeScript', 'Tailwind CSS'],
                'demo_link' => 'https://v-tube-five.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/v-tube',
                'category' => 'web',
                'sort_order' => 2,
                'is_featured' => true,
            ],
            [
                'title' => 'Laravel Blog API',
                'description' => 'RESTful API សម្រាប់ប្រព័ន្ធប្លុក រួមមាន Docker, Nginx, Postman collection និង PHPUnit tests។',
                'image' => $this->resolveProjectImage('Laravel Blog API', '/assets/images/projects/Laravel Blog API.jpg'),
                'technologies' => ['Laravel', 'PHP', 'Docker', 'REST API'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/laravel_blog_api',
                'category' => 'backend',
                'sort_order' => 3,
                'is_featured' => true,
            ],
            [
                'title' => 'V-Studio',
                'description' => 'កម្មវិធី Desktop AI Video Generator (Tauri 2 + React 19 + Rust) សម្រាប់បង្កើតវីដេអូរឿងខ្មែរ 2D ពី Script, Voice, Images រហូតដល់ Export។',
                'image' => $this->resolveProjectImage('V-Studio', '/assets/images/projects/V-Studio.jpg'),
                'technologies' => ['Tauri 2', 'React 19', 'Rust', 'AI Video'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/V-Studio',
                'category' => 'tool',
                'sort_order' => 4,
                'is_featured' => true,
            ],
            [
                'title' => 'Ecommerce Flutter',
                'description' => 'កម្មវិធីលក់ទំនិញអនឡាញលើទូរស័ព្ទ បង្កើតដោយ Flutter និង Firebase។',
                'image' => $this->resolveProjectImage('Ecommerce Flutter', '/assets/images/projects/Ecommerce Flutter.jpg'),
                'technologies' => ['Flutter', 'Dart', 'Firebase'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/Ecommerce_Flutter',
                'category' => 'mobile',
                'sort_order' => 5,
                'is_featured' => true,
            ],
            [
                'title' => 'AI Trader',
                'description' => 'ប្រព័ន្ធវិភាគ និងជួញដូរជាមួយ AI ដែលមានទាំង Frontend និង Backend។',
                'image' => $this->resolveProjectImage('AI Trader', '/assets/images/projects/AI Trader.jpg'),
                'technologies' => ['Full-Stack', 'JavaScript', 'AI'],
                'demo_link' => 'https://frontend-eta-brown-15.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/ai-trader',
                'category' => 'web',
                'sort_order' => 6,
                'is_featured' => true,
            ],
            // More Web Projects
            [
                'title' => 'Recipe Admin',
                'description' => 'ផ្ទាំងគ្រប់គ្រងមុខម្ហូប (Admin Dashboard) បង្កើតដោយ React, TypeScript និង Vite។',
                'image' => $this->resolveProjectImage('Recipe Admin', '/assets/images/projects/Web Admin.jpg', ['Web Admin']),
                'technologies' => ['React', 'TypeScript', 'Vite'],
                'demo_link' => 'https://recipe-admin-nin.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/recipe-admin',
                'category' => 'web',
                'sort_order' => 7,
                'is_featured' => false,
            ],
            [
                'title' => 'Web Admin',
                'description' => 'ផ្ទាំងគ្រប់គ្រងគេហទំព័រ បង្កើតដោយ Vue 3, TypeScript, Vitest និង Playwright។',
                'image' => $this->resolveProjectImage('Web Admin', '/assets/images/projects/Web Admin.jpg'),
                'technologies' => ['Vue 3', 'TypeScript', 'Vite'],
                'demo_link' => 'https://web-admin-snowy-rho.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/web-admin',
                'category' => 'web',
                'sort_order' => 8,
                'is_featured' => false,
            ],
            [
                'title' => 'Recipe Web',
                'description' => 'គេហទំព័រស្វែងរក និងចែករំលែករូបមន្តធ្វើម្ហូប បង្កើតដោយ React និង Vite។',
                'image' => $this->resolveProjectImage('Recipe Web', '/assets/images/projects/Web Admin.jpg', ['Web Admin']),
                'technologies' => ['React', 'JavaScript', 'Vite'],
                'demo_link' => 'https://recipe-web-public.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/recipe-web',
                'category' => 'web',
                'sort_order' => 9,
                'is_featured' => false,
            ],
            [
                'title' => 'Wedding Web',
                'description' => 'គេហទំព័រធៀបការខ្មែរអនឡាញ (ខ្មែរ/អង់គ្លេស) រួមមាន Countdown, Bakong KHQR, Photo Gallery, Guestbook និងតន្ត្រី Web Audio។',
                'image' => $this->resolveProjectImage('Wedding Web', '/assets/images/projects/Wedding Web.jpg'),
                'technologies' => ['HTML', 'CSS', 'JavaScript', 'KHQR'],
                'demo_link' => 'https://wwdding-web.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/wwdding-web',
                'category' => 'web',
                'sort_order' => 10,
                'is_featured' => false,
            ],
            [
                'title' => 'Khmer Portfolio',
                'description' => 'គេហទំព័រផលប័ត្រផ្ទាល់ខ្លួនជាភាសាខ្មែរ បង្កើតដោយ React, TypeScript និង Tailwind CSS។',
                'image' => $this->resolveProjectImage('Khmer Portfolio', '/assets/images/projects/Khmer Portfolio.png'),
                'technologies' => ['React', 'TypeScript', 'Tailwind CSS'],
                'demo_link' => 'https://khmer-portfolio-project-masterpiece.vercel.app',
                'repo_link' => 'https://github.com/VisutSEM/khmer-portfolio-project-masterpiece',
                'category' => 'web',
                'sort_order' => 11,
                'is_featured' => false,
            ],
            // More Mobile Projects
            [
                'title' => 'Siem Reap Tour App',
                'description' => 'គម្រោងសាកលវិទ្យាល័យន័រតុន (ឆ្នាំទី៣ ឆមាសទី១) សម្រាប់ណែនាំទេសចរណ៍ខេត្តសៀមរាប។',
                'image' => $this->resolveProjectImage('Siem Reap Tour App', '/assets/images/projects/Siem Reap Tour App.jpg'),
                'technologies' => ['Flutter', 'Dart', 'Mobile UI'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/Siem-Reap-Tour-App',
                'category' => 'mobile',
                'sort_order' => 12,
                'is_featured' => false,
            ],
            [
                'title' => 'Flutter Movie App',
                'description' => 'កម្មវិធីទូរស័ព្ទបង្ហាញព័ត៌មានភាពយន្ត បង្កើតដោយ Flutter និង Dart។',
                'image' => $this->resolveProjectImage('Flutter Movie App', '/assets/images/projects/Flutter Movie App.jpg'),
                'technologies' => ['Flutter', 'Dart', 'REST API'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/flutter-movie-app',
                'category' => 'mobile',
                'sort_order' => 13,
                'is_featured' => false,
            ],
            [
                'title' => 'ACLEDA UI Clone',
                'description' => 'ការរចនា និងសាកល្បង UI កម្មវិធីធនាគារ ACLEDA ដោយប្រើ Flutter។',
                'image' => $this->resolveProjectImage('ACLEDA UI Clone', '/assets/images/projects/ACELEDA-UI.png', ['ACELEDA-UI']),
                'technologies' => ['Flutter', 'Dart', 'UI/UX'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/ACELEDA-UI-',
                'category' => 'mobile',
                'sort_order' => 14,
                'is_featured' => false,
            ],
            // More Backend Projects
            [
                'title' => 'Laravel Practice',
                'description' => 'គម្រោងអនុវត្តន៍ Laravel, Blade templates, routing និង database models។',
                'image' => $this->resolveProjectImage('Laravel Practice', '/assets/images/projects/project-3.jpg'),
                'technologies' => ['Laravel', 'PHP', 'Blade'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/Laravel_Practice',
                'category' => 'backend',
                'sort_order' => 15,
                'is_featured' => false,
            ],
            // More Tools & Utilities
            [
                'title' => 'GetX CLI Template',
                'description' => 'ឧបករណ៍ និងគំរូ Flutter GetX architecture រួមជាមួយ mock JSON API។',
                'image' => $this->resolveProjectImage('GetX CLI Template', '/assets/images/projects/project-4.jpg'),
                'technologies' => ['Flutter', 'GetX', 'JSON Server'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/getx_cli',
                'category' => 'tool',
                'sort_order' => 16,
                'is_featured' => false,
            ],
            [
                'title' => 'Database Helper',
                'description' => 'មុខងារជំនួយសម្រាប់គ្រប់គ្រង local database ក្នុងកម្មវិធី Flutter។',
                'image' => $this->resolveProjectImage('Database Helper', '/assets/images/projects/project-3.jpg'),
                'technologies' => ['Flutter', 'Dart', 'SQLite'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/VisutSEM/Database_Helper',
                'category' => 'tool',
                'sort_order' => 17,
                'is_featured' => false,
                'is_contribution' => false,
            ],
            // Contributed Team Projects
            [
                'title' => 'NextGenAcademy CodeLearning',
                'description' => 'គម្រោងសហការអភិវឌ្ឍគេហទំព័ររៀនសរសេរកូដ បង្កើតដោយ Vue និង Tailwind CSS (រួមចំណែកបន្ថែមមុខងារ Course)។',
                'image' => $this->resolveProjectImage('NextGenAcademy CodeLearning', '/assets/images/projects/NextGenAcademy CodeLearning.jpg'),
                'technologies' => ['Vue', 'JavaScript', 'Team Project'],
                'demo_link' => 'https://next-gen-academy-code-learning.vercel.app',
                'repo_link' => 'https://github.com/Chum-Phula/NextGenAcademy-CodeLearning',
                'category' => 'web',
                'sort_order' => 18,
                'is_featured' => true,
                'is_contribution' => true,
            ],
            [
                'title' => 'KH Driving Rule App',
                'description' => 'កម្មវិធីទូរស័ព្ទរៀនច្បាប់ចរាចរណ៍កម្ពុជា បង្កើតដោយ Flutter (រួមចំណែកផ្នែក Driving Skill, Right Of Way & UI Views)។',
                'image' => $this->resolveProjectImage('KH Driving Rule App', '/assets/images/projects/KH Driving Rule App.jpg'),
                'technologies' => ['Flutter', 'Dart', 'Team Project'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/Narak76543/kh_driving_rule_app',
                'category' => 'mobile',
                'sort_order' => 19,
                'is_featured' => true,
                'is_contribution' => true,
            ],
            [
                'title' => 'Librarian Mobile',
                'description' => 'កម្មវិធីទូរស័ព្ទគ្រប់គ្រងបណ្ណាល័យ បង្កើតដោយ Flutter (រួមចំណែក Login Screen, Status Color & Bottom Navbar)។',
                'image' => $this->resolveProjectImage('Librarian Mobile', '/assets/images/projects/Librarian Mobile.jpg'),
                'technologies' => ['Flutter', 'Dart', 'Team Project'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/Narak76543/librarain_mobile',
                'category' => 'mobile',
                'sort_order' => 20,
                'is_featured' => false,
                'is_contribution' => true,
            ],
            [
                'title' => 'Librarian Web Admin',
                'description' => 'ផ្ទាំងគ្រប់គ្រងប្រព័ន្ធបណ្ណាល័យលើគេហទំព័រ បង្កើតដោយ Vue។',
                'image' => $this->resolveProjectImage('Librarian Web Admin', '/assets/images/projects/Web Admin.jpg', ['Web Admin']),
                'technologies' => ['Vue', 'Web Admin', 'Team Project'],
                'demo_link' => 'https://librarain-web-admin.vercel.app',
                'repo_link' => 'https://github.com/Narak76543/librarain_web_admin',
                'category' => 'web',
                'sort_order' => 21,
                'is_featured' => false,
                'is_contribution' => true,
            ],
            [
                'title' => 'E-Commerce Flutter (Team)',
                'description' => 'កម្មវិធីលក់ទំនិញលើទូរស័ព្ទដោយ Flutter (រួមចំណែក GetX CLI setup និងមុខងារ app)។',
                'image' => $this->resolveProjectImage('E-Commerce Flutter (Team)', '/assets/images/projects/project-1.jpg'),
                'technologies' => ['Flutter', 'Dart', 'GetX'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/rinrithyreach/E-Commerce-Flutter',
                'category' => 'mobile',
                'sort_order' => 22,
                'is_featured' => false,
                'is_contribution' => true,
            ],
            [
                'title' => 'E-Commerce Laravel (Team)',
                'description' => 'ប្រព័ន្ធ Backend API សម្រាប់ហាងលក់ទំនិញអនឡាញ បង្កើតដោយ Laravel និង PHP។',
                'image' => $this->resolveProjectImage('E-Commerce Laravel (Team)', '/assets/images/projects/project-3.jpg'),
                'technologies' => ['Laravel', 'PHP', 'Team Project'],
                'demo_link' => null,
                'repo_link' => 'https://github.com/rinrithyreach/E-Commerce-Laravel',
                'category' => 'backend',
                'sort_order' => 23,
                'is_featured' => false,
                'is_contribution' => true,
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->updateOrCreate(
                ['repo_link' => $project['repo_link']],
                $project
            );
        }

        $skills = [
            // Frontend & Mobile (derived from GitHub repositories)
            ['name' => 'Flutter / Dart', 'category' => 'frontend', 'percentage' => 95, 'sort_order' => 1],
            ['name' => 'TypeScript', 'category' => 'frontend', 'percentage' => 88, 'sort_order' => 2],
            ['name' => 'React / Next.js', 'category' => 'frontend', 'percentage' => 85, 'sort_order' => 3],
            ['name' => 'Vue.js', 'category' => 'frontend', 'percentage' => 80, 'sort_order' => 4],
            ['name' => 'HTML / Tailwind CSS', 'category' => 'frontend', 'percentage' => 92, 'sort_order' => 5],
            // Backend & Database
            ['name' => 'Laravel', 'category' => 'backend', 'percentage' => 88, 'sort_order' => 1],
            ['name' => 'PHP', 'category' => 'backend', 'percentage' => 85, 'sort_order' => 2],
            ['name' => 'Blade', 'category' => 'backend', 'percentage' => 80, 'sort_order' => 3],
            ['name' => 'SQLite / MySQL', 'category' => 'backend', 'percentage' => 78, 'sort_order' => 4],
            ['name' => 'Python / REST API', 'category' => 'backend', 'percentage' => 72, 'sort_order' => 5],
            // Tools & Systems
            ['name' => 'Git / GitHub', 'category' => 'other', 'percentage' => 90, 'sort_order' => 1],
            ['name' => 'Tauri / Rust', 'category' => 'other', 'percentage' => 74, 'sort_order' => 2],
            ['name' => 'Firebase', 'category' => 'other', 'percentage' => 78, 'sort_order' => 3],
            ['name' => 'Docker', 'category' => 'other', 'percentage' => 68, 'sort_order' => 4],
            ['name' => 'UI/UX & Figma', 'category' => 'other', 'percentage' => 76, 'sort_order' => 5],
        ];

        foreach ($skills as $skill) {
            Skill::query()->updateOrCreate(
                ['name' => $skill['name'], 'category' => $skill['category']],
                $skill
            );
        }

        // Clear demo testimonials without email so only real visitor comments appear
        Testimonial::query()
            ->whereNull('email')
            ->delete();
    }

    /**
     * Resolve a project image by matching its title against files in frontend/public/assets/images/projects.
     *
     * @param  array<int, string>  $aliases
     */
    private function resolveProjectImage(string $title, string $fallback, array $aliases = []): string
    {
        $dir = base_path('../frontend/public/assets/images/projects');
        if (!is_dir($dir)) {
            return $fallback;
        }

        $files = array_values(array_filter(scandir($dir) ?: [], static fn (string $f): bool => $f !== '.' && $f !== '..'));
        $normalize = static fn (string $value): string => strtolower((string) preg_replace('/[^a-z0-9]+/i', '', $value));
        $candidates = array_map($normalize, array_merge([$title], $aliases));

        foreach ($files as $file) {
            $baseName = pathinfo($file, PATHINFO_FILENAME);
            if (in_array($normalize($baseName), $candidates, true)) {
                return '/assets/images/projects/' . $file;
            }
        }

        return $fallback;
    }
}
