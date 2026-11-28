<?php

namespace App\Http\Controllers;

use App\Support\LocalizedPage;
use Inertia\Response;

class PrivacyController extends Controller
{
    /**
     * Show the privacy policy.
     */
    public function __invoke(): Response
    {
        return LocalizedPage::render('privacy', 'privacy', [], [], [
            'title' => __('site.privacy.meta_title'),
            'description' => __('site.privacy.meta_description'),
        ]);
    }
}
