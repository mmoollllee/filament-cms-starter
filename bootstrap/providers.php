<?php

use App\Providers\AppServiceProvider;
use App\Providers\CmsServiceProvider;
use App\Providers\Filament\PanelProvider;

return [
    AppServiceProvider::class,
    CmsServiceProvider::class,
    PanelProvider::class,
];
