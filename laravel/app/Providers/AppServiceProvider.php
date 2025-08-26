<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Messaging;
use GuzzleHttp\Client;
use GuzzleHttp\ClientInterface;

class AppServiceProvider extends ServiceProvider
{
    public function register()
    {
        // Bind the GuzzleHttp\ClientInterface to GuzzleHttp\Client
        $this->app->bind(ClientInterface::class, Client::class);

        $this->app->singleton(Messaging::class, function ($app) {
            $serviceAccountPath = config('firebase.projects.app.credentials.file');

            if (is_null($serviceAccountPath)) {
                throw new \Exception('Firebase service account file path is not set.');
            }

            $factory = (new Factory)->withServiceAccount($serviceAccountPath);

            return $factory->createMessaging();
        });
    }

    public function boot()
    {
        //
    }
}
