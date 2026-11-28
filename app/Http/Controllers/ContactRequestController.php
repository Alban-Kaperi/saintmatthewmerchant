<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequestRequest;
use App\Mail\ContactRequestReceived;
use App\Models\ContactRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ContactRequestController extends Controller
{
    /**
     * Store a request sent through the website's contact form.
     */
    public function store(StoreContactRequestRequest $request): RedirectResponse
    {
        $contactRequest = ContactRequest::create($request->safe()->except(['website', 'consent']));

        if ($recipient = config('site.contact.recipient')) {
            Mail::to($recipient)->send(new ContactRequestReceived($contactRequest));
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => trans('site.clients.form.success', [], $contactRequest->locale),
        ]);

        return back();
    }
}
