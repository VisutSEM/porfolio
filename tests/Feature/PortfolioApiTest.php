<?php

namespace Tests\Feature;

use App\Mail\ContactMessageReceived;
use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_portfolio_endpoint_returns_seeded_data_without_authentication(): void
    {
        $this->seed(PortfolioSeeder::class);

        $response = $this->getJson('/api/portfolio');

        $response->assertOk()
            ->assertJsonPath('profile.brand_initials', 'VS')
            ->assertJsonPath('profile.hero_image', '/assets/images/profile/profile.jpg')
            ->assertJsonCount(23, 'projects')
            ->assertJsonCount(5, 'skills.frontend')
            ->assertJsonCount(5, 'skills.backend')
            ->assertJsonCount(5, 'skills.other')
            ->assertJsonCount(0, 'testimonials');
    }

    public function test_projects_can_be_filtered_and_managed_without_authentication(): void
    {
        $this->seed(PortfolioSeeder::class);

        $this->getJson('/api/projects?category=mobile')
            ->assertOk()
            ->assertJsonCount(8);

        $this->getJson('/api/projects?category=tool')
            ->assertOk()
            ->assertJsonCount(3);

        $this->getJson('/api/projects?category=contributed')
            ->assertOk()
            ->assertJsonCount(6);

        $createResponse = $this->postJson('/api/projects', [
            'title' => 'New Portfolio Project',
            'description' => 'Testing SQLite persistence',
            'image' => '/assets/images/projects/project-1.jpg',
            'technologies' => ['Laravel', 'SQLite', 'React'],
            'category' => 'web',
        ]);

        $createResponse->assertCreated()
            ->assertJsonPath('title', 'New Portfolio Project');

        $projectId = $createResponse->json('id');

        $this->putJson("/api/projects/{$projectId}", [
            'title' => 'Updated Project',
        ])->assertOk()->assertJsonPath('title', 'Updated Project');

        $this->deleteJson("/api/projects/{$projectId}")
            ->assertOk();

        $this->assertDatabaseMissing('projects', ['id' => $projectId]);
    }

    public function test_contact_form_validates_saves_and_emails_owner(): void
    {
        Mail::fake();
        $this->seed(PortfolioSeeder::class);
        config(['mail.to.address' => 'svisut123@gmail.com']);

        $this->postJson('/api/contact', [
            'name' => '',
            'email' => 'not-an-email',
            'message' => '',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'message']);

        $response = $this->postJson('/api/contact', [
            'name' => 'Sokha',
            'email' => 'sokha@example.com',
            'message' => 'Hello Visut, let us collaborate on a Laravel project!',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.email', 'sokha@example.com')
            ->assertJsonPath('mail_sent', true);

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Sokha',
            'email' => 'sokha@example.com',
            'is_read' => false,
        ]);

        Mail::assertSent(ContactMessageReceived::class, function (ContactMessageReceived $mail) {
            return $mail->hasTo('svisut123@gmail.com')
                && $mail->hasReplyTo('sokha@example.com', 'Sokha');
        });

        $messageId = $response->json('data.id');

        $this->patchJson("/api/contacts/{$messageId}/read")
            ->assertOk()
            ->assertJsonPath('is_read', true);

        $this->deleteJson("/api/contacts/{$messageId}")
            ->assertOk();
    }

    public function test_github_contributions_endpoint_parses_calendar_without_authentication(): void
    {
        $this->seed(PortfolioSeeder::class);

        Http::fake([
            'https://github.com/users/VisutSEM/contributions*' => Http::response(<<<'HTML'
                <div>
                  <h2 id="js-contribution-activity-description">196 contributions in the last year</h2>
                  <table>
                    <tr>
                      <td data-date="2026-11-28" id="day-1" data-level="3" class="ContributionCalendar-day"></td>
                      <tool-tip for="day-1">5 contributions on November 28th.</tool-tip>
                      <td data-date="2026-11-29" id="day-2" data-level="0" class="ContributionCalendar-day"></td>
                      <tool-tip for="day-2">No contributions on November 29th.</tool-tip>
                    </tr>
                  </table>
                </div>
            HTML, 200),
        ]);

        $this->getJson('/api/github/contributions')
            ->assertOk()
            ->assertJsonPath('username', 'VisutSEM')
            ->assertJsonPath('total', 196)
            ->assertJsonPath('label', '196 contributions in the last year')
            ->assertJsonCount(2, 'days')
            ->assertJsonPath('days.0.date', '2026-11-28')
            ->assertJsonPath('days.0.count', 5)
            ->assertJsonPath('days.0.level', 3);
    }

    public function test_visitor_can_submit_comment_and_it_appears_in_portfolio_without_exposing_email(): void
    {
        $this->seed(PortfolioSeeder::class);

        $this->postJson('/api/testimonials', [
            'name' => '',
            'email' => 'bad-email',
            'testimonial' => '',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'testimonial']);

        $response = $this->postJson('/api/testimonials', [
            'name' => 'Dara',
            'email' => 'dara@example.com',
            'testimonial' => 'Great portfolio and clean Laravel + React setup!',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.name', 'Dara')
            ->assertJsonMissingPath('data.email');

        $this->assertDatabaseHas('testimonials', [
            'name' => 'Dara',
            'email' => 'dara@example.com',
        ]);

        $this->getJson('/api/portfolio')
            ->assertOk()
            ->assertJsonCount(1, 'testimonials')
            ->assertJsonPath('testimonials.0.name', 'Dara')
            ->assertJsonMissingPath('testimonials.0.email');
    }

    public function test_github_tech_stack_endpoint_aggregates_languages_and_technologies(): void
    {
        $this->seed(PortfolioSeeder::class);

        Http::fake([
            'https://api.github.com/users/VisutSEM/repos*' => Http::response([
                [
                    'name' => 'derleng-app',
                    'fork' => false,
                    'language' => 'Dart',
                    'languages_url' => 'https://api.github.com/repos/VisutSEM/derleng-app/languages',
                ],
                [
                    'name' => 'v-tube',
                    'fork' => false,
                    'language' => 'TypeScript',
                    'languages_url' => 'https://api.github.com/repos/VisutSEM/v-tube/languages',
                ],
            ], 200),
            'https://api.github.com/repos/VisutSEM/derleng-app/languages' => Http::response([
                'Dart' => 2000,
                'C++' => 100,
            ], 200),
            'https://api.github.com/repos/VisutSEM/v-tube/languages' => Http::response([
                'TypeScript' => 1000,
            ], 200),
        ]);

        $this->getJson('/api/github/tech-stack')
            ->assertOk()
            ->assertJsonPath('username', 'VisutSEM')
            ->assertJsonPath('repos_analyzed', 2)
            ->assertJsonPath('top_language', 'Dart')
            ->assertJsonPath('languages.0.name', 'Dart')
            ->assertJsonPath('technologies.0.name', 'Flutter');
    }

    public function test_contact_form_can_deliver_email_via_resend_https_api(): void
    {
        $this->seed(PortfolioSeeder::class);
        config([
            'mail.to.address' => 'svisut123@gmail.com',
            'services.resend.key' => 're_test_key_123',
        ]);

        Http::fake([
            'https://api.resend.com/emails' => Http::response(['id' => 'email_123'], 200),
        ]);

        $this->postJson('/api/contact', [
            'name' => 'Visut Tester',
            'email' => 'visitor@example.com',
            'message' => 'Testing Resend HTTPS delivery on Render Free tier.',
        ])->assertCreated()
            ->assertJsonPath('mail_sent', true);

        Http::assertSent(function ($request) {
            return $request->url() === 'https://api.resend.com/emails'
                && $request['to'] === ['svisut123@gmail.com']
                && $request['reply_to'] === 'visitor@example.com';
        });
    }
}
