<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use App\Models\Profile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactMessageController extends Controller
{
    /**
     * Display a listing of contact messages.
     */
    public function index(): JsonResponse
    {
        return response()->json(
            ContactMessage::query()->latest()->get()
        );
    }

    /**
     * Store a newly submitted contact form message and email the portfolio owner.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'message' => ['required', 'string', 'min:2', 'max:5000'],
        ]);

        $contactMessage = ContactMessage::query()->create($validated);

        $recipient = config('mail.to.address') ?: Profile::query()->value('email');
        $mailSent = false;

        if ($recipient) {
            $resendKey = config('services.resend.key');

            if (filled($resendKey)) {
                $mailSent = $this->sendViaResend((string) $resendKey, (string) $recipient, $contactMessage);
            } else {
                try {
                    Mail::to($recipient)->send(new ContactMessageReceived($contactMessage));
                    $mailSent = true;
                } catch (\Throwable $e) {
                    $error = 'Failed to send contact notification email: ' . $e->getMessage();
                    Log::warning($error);
                    error_log($error);
                }
            }
        }

        return response()->json([
            'message' => 'សារត្រូវបានផ្ញើដោយជោគជ័យ!',
            'mail_sent' => $mailSent,
            'data' => $contactMessage,
        ], 201);
    }

    /**
     * Mark a contact message as read.
     */
    public function markAsRead(ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->update(['is_read' => true]);

        return response()->json($contactMessage->fresh());
    }

    /**
     * Remove a contact message.
     */
    public function destroy(ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->delete();

        return response()->json(['message' => 'Contact message deleted successfully.']);
    }

    private function sendViaResend(string $apiKey, string $recipient, ContactMessage $contactMessage): bool
    {
        try {
            $from = (string) config('services.resend.from', 'Visut Portfolio <onboarding@resend.dev>');
            $html = view('emails.contact-message', ['contactMessage' => $contactMessage])->render();

            $response = Http::withToken($apiKey)
                ->acceptJson()
                ->timeout(10)
                ->post('https://api.resend.com/emails', [
                    'from' => $from,
                    'to' => [$recipient],
                    'reply_to' => $contactMessage->email,
                    'subject' => 'New Portfolio Contact Message from ' . $contactMessage->name,
                    'html' => $html,
                ]);

            if ($response->successful()) {
                return true;
            }

            $error = 'Resend API failed (' . $response->status() . '): ' . $response->body();
            Log::warning($error);
            error_log($error);
        } catch (\Throwable $e) {
            $error = 'Failed to send via Resend API: ' . $e->getMessage();
            Log::warning($error);
            error_log($error);
        }

        return false;
    }
}
