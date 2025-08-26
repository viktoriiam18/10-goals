<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use App\Models\User;
use App\Models\Goal;
use App\Notifications\GoalReminder;

class SendGoalReminder extends Command
{
    /*protected $signature = 'goals:remind';

    protected $description = 'Send a reminder to users who have not set their goals by 12 p.m.';

    public function __construct()
    {
        Log::info('SendGoalReminder: Constructing command.');
        parent::__construct();
    }

    public function handle()
    {
        Log::info('SendGoalReminder: Handling command.');

        $users = User::all();
        Log::info('SendGoalReminder: Retrieved users.', ['user_count' => count($users)]);

        foreach ($users as $user) {
            Log::info('SendGoalReminder: Checking goals for user.', ['user_id' => $user->id]);
            $goalsToday = Goal::where('user_id', $user->id)
                ->whereDate('created_at', now()->toDateString())
                ->exists();

            if (!$goalsToday) {
                Log::info('SendGoalReminder: No goals set for today. Sending notification.', ['user_id' => $user->id]);
                $notification = new GoalReminder();
                $user->notify($notification);
                $notification->toCustomFirebase($user); // Manually calling the custom method
            } else {
                Log::info('SendGoalReminder: Goals already set for today.', ['user_id' => $user->id]);
            }
        }

        Log::info('SendGoalReminder: Goal reminders sent successfully.');
    }*/
    protected $signature = 'goals:remind';

    protected $description = 'Send a reminder to users who have not set their goals by 12 p.m.';

    public function handle()
    {
        Log::info('SendGoalReminder: Starting reminder check');

        $usersWithGoals = Goal::whereDate('created_at', now()->toDateString())
            ->pluck('user_id')
            ->toArray();

        User::chunk(100, function ($users) use ($usersWithGoals) {
            foreach ($users as $user) {
                if (!in_array($user->id, $usersWithGoals) && $user->fcm_token) {
                    Log::info("SendGoalReminder: Sending reminder to user", ['user_id' => $user->id]);
                    //$user->notify(new GoalReminder());
                    $notification = new GoalReminder();
                    $user->notify($notification);
                    $notification->toCustomFirebase($user); // Manually calling the custom method
                } else {
                    Log::info("SendGoalReminder: User already has goals", ['user_id' => $user->id]);
                }
            }
        });

        Log::info('SendGoalReminder: Done sending reminders');
    }
}
