<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Goal extends Model
{
    use HasFactory;

    // Assuming you're using guarded to protect against mass-assignment
    protected $guarded = [];

    // Fields that you'll be adding in your migration
    protected $fillable = ['text', 'user_id'];

    // Define the relationship with the User model
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
