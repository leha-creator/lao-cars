<aside
    id="analytics-consent"
    aria-labelledby="analytics-consent-title"
    x-data="analyticsConsent"
    x-on:storage.window="sync($event)"
    x-on:pageshow.window="if ($event.persisted) init()"
    x-on:analytics-settings.window="open = true; $nextTick(() => $refs.title.focus())"
    x-show="open"
    x-cloak
    class="fixed inset-x-3 bottom-3 z-50 mx-auto max-h-[85dvh] max-w-2xl overflow-auto rounded-card border border-line-strong bg-surface p-5 text-ink shadow-lg sm:p-6"
>
    <h2 x-ref="title" tabindex="-1" id="analytics-consent-title" class="text-lg font-semibold">Аналитические cookie</h2>
    <p class="mt-2 text-sm text-ink-muted">
        С вашего разрешения Яндекс Метрика использует cookie для анализа посещений,
        а Вебвизор записывает взаимодействия со страницами. Вы можете отказаться и пользоваться сайтом.
        Условия описаны в <a href="{{ route('privacy.index') }}" class="underline">политике обработки персональных данных</a>.
    </p>
    <div class="mt-4 flex flex-wrap gap-3">
        @foreach (['granted' => 'Разрешить аналитику', 'denied' => 'Отказаться'] as $choice => $label)
            <button type="button" x-on:click="save('{{ $choice }}')" class="rounded-full border border-line-strong px-4 py-2 text-sm font-semibold hover:border-accent">
                {{ $label }}
            </button>
        @endforeach
    </div>
</aside>
