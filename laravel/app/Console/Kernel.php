<?php

namespace App\Console;

use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;
use Illuminate\Support\Facades\Log;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     */
    protected function schedule(Schedule $schedule)
    {
        $schedule->command('goals:remind')
        ->dailyAt('14:18')
        ->timezone('America/New_York')
        ->before(function () {
            Log::info('SendGoalReminder: Scheduled command is about to run.');
        })
        ->after(function () {
            Log::info('SendGoalReminder: Scheduled command finished running.');
        });
    }

    /*protected function schedule(Schedule $schedule)
{
    $schedule->call(function () {
        Log::info('Scheduler is working: ' . now());
    })->everyMinute();
}*/


    /**
     * Register the commands for the application.
     */
    protected function commands(): void
    {
        $this->load(__DIR__.'/Commands');

        require base_path('routes/console.php');
    }
}
