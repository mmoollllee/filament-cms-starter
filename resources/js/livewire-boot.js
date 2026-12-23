import { Livewire, Alpine } from '../../vendor/livewire/livewire/dist/livewire.esm';
// Asks in German whether to load an expired page anew. After Livewire, which it hooks into.
import '../../vendor/mmoollllee/filament-cms-core/resources/js/expired-page.js';

export function startLivewire() {
    window.Alpine = Alpine;
    window.Livewire = Livewire;
    Livewire.start();
}
