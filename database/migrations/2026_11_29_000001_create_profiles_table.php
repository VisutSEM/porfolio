<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->string('badge_text')->default('Portfolio 2026');
            $table->string('brand_initials')->default('VS');
            $table->string('brand_name')->default('វិសុត SEM');
            $table->string('hero_greeting');
            $table->string('hero_name');
            $table->json('roles');
            $table->text('hero_bio');
            $table->string('hero_image')->default('/assets/images/profile/profile.svg');
            $table->string('availability_label')->default('Available for projects');
            $table->string('availability_text');
            $table->json('quick_stats');
            $table->text('about_subtitle');
            $table->string('about_name');
            $table->string('about_image')->default('/assets/images/profile/profile.svg');
            $table->json('about_paragraphs');
            $table->text('personal_interest');
            $table->json('cv_highlights');
            $table->json('about_skills_summary');
            $table->string('cv_url')->default('/myCV.pdf');
            $table->string('email');
            $table->string('phone');
            $table->string('location');
            $table->text('map_embed_url')->nullable();
            $table->json('social_links');
            $table->string('copyright_name')->default('វិសុត​កូដ');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
