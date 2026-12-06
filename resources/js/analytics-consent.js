const preferenceKey = 'laocars.analytics.v1';
const counterId = 114869686;

function readChoice() {
    try {
        return localStorage.getItem(preferenceKey);
    } catch {
        return null;
    }
}

export default function analyticsConsent() {
    let script;
    let ready = false;
    let active = false;

    return {
        open: false,
        choice: null,

        init() {
            this.apply(readChoice());
        },

        save(choice) {
            try {
                localStorage.setItem(preferenceKey, choice);
            } catch {
                // Если хранилище закрыто, выбор действует на текущей странице.
            }
            this.apply(choice);
        },

        sync(event) {
            if (event.key === preferenceKey || event.key === null) this.apply(readChoice());
        },

        apply(choice) {
            this.choice = choice;
            this.open = choice !== 'granted' && choice !== 'denied';
            if (choice !== 'granted') {
                if (active) window.ym(counterId, 'destruct');
                active = false;
                return;
            }

            if (ready) {
                this.startCounter();
                return;
            }
            if (script) return;

            window.ym = window.ym || function () {
                (window.ym.a ||= []).push(arguments);
            };
            window.ym.l = Date.now();
            script = document.createElement('script');
            script.async = true;
            script.onload = () => {
                ready = true;
                if (this.choice === 'granted') this.startCounter();
            };
            script.onerror = () => {
                script.remove();
                script = null;
            };
            script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counterId;
            document.head.append(script);
        },

        startCounter() {
            if (active) return;
            window.ym(counterId, 'init', {
                ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer',
                referrer: document.referrer, url: location.href,
                accurateTrackBounce: true, trackLinks: true,
            });
            active = true;
        },
    };
}
