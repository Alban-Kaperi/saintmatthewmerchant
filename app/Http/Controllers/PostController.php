<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Support\LocalizedPage;
use Illuminate\Support\Facades\App;
use Inertia\Response;

class PostController extends Controller
{
    /**
     * List the published posts, newest first.
     */
    public function index(): Response
    {
        $locale = App::getLocale();

        $posts = Post::query()
            ->latest()
            ->paginate(9)
            ->through(fn (Post $post): array => [
                'id' => $post->id,
                'title' => $post->titleFor($locale),
                'excerpt' => $post->excerptFor($locale),
                'thumbnailUrl' => $post->thumbnail_url,
                'date' => $this->localizedDate($post, $locale),
                'dateTime' => $post->created_at->toAtomString(),
                'url' => LocalizedPage::url('posts.show', $locale, ['post' => $post->slug]),
            ]);

        // Each page of the list is its own canonical address.
        $pageParameters = $posts->currentPage() > 1 ? ['page' => $posts->currentPage()] : [];

        return LocalizedPage::render('posts/index', 'posts.index', $pageParameters, [
            'posts' => $posts,
        ], [
            'title' => __('site.posts.meta_title'),
            'description' => __('site.posts.meta_description'),
        ]);
    }

    /**
     * Show a single post.
     */
    public function show(Post $post): Response
    {
        $locale = App::getLocale();

        return LocalizedPage::render('posts/show', 'posts.show', ['post' => $post->slug], [
            'post' => [
                'title' => $post->titleFor($locale),
                'bodyHtml' => $post->bodyHtmlFor($locale),
                'thumbnailUrl' => $post->thumbnail_url,
                'date' => $this->localizedDate($post, $locale),
                'dateTime' => $post->created_at->toAtomString(),
            ],
        ], [
            'title' => $post->titleFor($locale).' — Saint Matthew Merchant LLC',
            'description' => $post->excerptFor($locale),
            'image' => $post->thumbnail_url,
            'type' => 'article',
            'schema' => [
                '@type' => 'BlogPosting',
                'headline' => $post->titleFor($locale),
                'inLanguage' => $locale,
                'author' => ['@type' => 'Organization', 'name' => 'Saint Matthew Merchant LLC'],
                'description' => $post->excerptFor($locale),
                'image' => $post->thumbnail_url,
                'datePublished' => $post->created_at->toAtomString(),
                'dateModified' => $post->updated_at->toAtomString(),
                'mainEntityOfPage' => LocalizedPage::url('posts.show', $locale, ['post' => $post->slug]),
                'publisher' => [
                    '@type' => 'Organization',
                    'name' => 'Saint Matthew Merchant LLC',
                    'logo' => asset('images/logo-dark.png'),
                ],
            ],
        ]);
    }

    /**
     * The publication date written out in the visitor's language.
     */
    private function localizedDate(Post $post, string $locale): string
    {
        $createdAt = $post->created_at->copy();
        $createdAt->locale($locale);

        return $createdAt->isoFormat('LL');
    }
}
