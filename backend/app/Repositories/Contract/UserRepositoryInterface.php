<?php

namespace App\Repositories\Contract;

use App\Models\User;

interface UserRepositoryInterface
{
    public function createUser(array $data): User;
}
