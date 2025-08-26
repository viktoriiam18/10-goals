<?php
use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification;

class FirebaseService
{
    protected $messaging;

    public function __construct()
    {
        $factory = (new \Kreait\Firebase\Factory())
            ->withServiceAccount(config('firebase.projects.app.credentials.file'))
            ->withDatabaseUri('https://your-database.firebaseio.com/');

        $this->messaging = $factory->createMessaging();
    }

    public function sendNotification($token, $title, $body, $data = [])
    {
        \Kreait\Firebase\Messaging\CloudMessage::withTarget('token', $token)
            ->withNotification(Notification::create($title, $body))
            ->withData($data);

        try {
            $this->messaging->send($message);
            Log::info('FirebaseService: FCM message sent successfully.', ['token' => $token]);
        } catch (\Kreait\Firebase\Exception\MessagingException $e) {
            Log::error('FirebaseService: Messaging error.', ['error' => $e->getMessage()]);
        } catch (\Kreait\Firebase\Exception\FirebaseException $e) {
            Log::error('FirebaseService: Firebase error.', ['error' => $e->getMessage()]);
        }
    }
}

