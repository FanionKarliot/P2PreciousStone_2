<?php

namespace App\Repositories\Eloquent;

use App\Models\User;
use App\Repositories\Contract\UserRepositoryInterface;
use App\Repositories\Eloquent\Common\AbstractCommonRepository;

class UserRepository extends AbstractCommonRepository implements UserRepositoryInterface
{
    /**
     * UserRepository constructor.
     */
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    public function createUser(array $data) : User {
        return $this->create($data);
    }
}
