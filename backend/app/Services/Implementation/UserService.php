<?php

namespace App\Services\Implementation;

use App\Models\User;
use App\Repositories\Contract\UserRepositoryInterface;
use App\Services\Contract\UserServiceInterface;

class UserService implements UserServiceInterface
{
    public function __construct(
        protected UserRepositoryInterface $userRepository
    ) {}

    public function createUser(array $data): User {
        return $this->userRepository->createUser($data);
    }
}
