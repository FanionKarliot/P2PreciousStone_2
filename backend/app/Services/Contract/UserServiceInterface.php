<?php

namespace App\Services\Contract;

use App\Models\User;

interface UserServiceInterface
{
    public function createUser(array $data): User;
}
