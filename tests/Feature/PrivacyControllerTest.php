<?php

use Inertia\Testing\AssertableInertia as Assert;

test('the privacy page renders in albanian at the root url', function () {
    $this->get(route('privacy'))
        ->assertOk()
        ->assertSee('<html lang="sq"', false)
        ->assertSee('<link rel="canonical" href="'.route('privacy').'">', false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('privacy')
            ->where('site.locale', 'sq')
            ->has('site.content.privacy.sections')
        );
});

test('the privacy page renders in the requested language', function (string $locale) {
    $url = route('localized.privacy', ['locale' => $locale]);

    $this->get($url)
        ->assertOk()
        ->assertSee('<html lang="'.$locale.'"', false)
        ->assertInertia(fn (Assert $page) => $page->where('site.locale', $locale));
})->with(['en', 'it']);

test('the privacy page is linked from the shared site data', function () {
    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page->where('site.privacyUrl', route('privacy')));
});
