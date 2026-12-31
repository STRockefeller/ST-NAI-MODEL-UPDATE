(() => {
    const textModels = [
        ['glm-4-6', 'GLM-4.6'],
        ['xialong-v1', 'Xialong'],
    ];
    const imageModels = [
        ['nai-diffusion-5-full', 'NAI Diffusion Anime V5 (Full)'],
        ['nai-diffusion-5-curated', 'NAI Diffusion Anime V5 (Curated)'],
    ];
    const byId = id => document.getElementById(id);
    const { eventSource, eventTypes } = SillyTavern.getContext();

    function syncOptions(list, models, enabled, saved) {
        if (!list) return;
        if (!enabled) {
            list.querySelectorAll('option[data-nai-update]').forEach(option => option.remove());
            return;
        }

        for (const [id, label] of models) {
            if (Array.from(list.options).some(option => option.value === id)) continue;
            const option = new Option(label, id);
            option.dataset.naiUpdate = '';
            list.append(option);
            // Restore saved selections without triggering ST's reconnect handler.
            if (list.tagName === 'SELECT' && saved === id) {
                list.value = id;
                $(list).trigger('change.select2');
            }
        }
    }

    function syncText() {
        const url = byId('generic_api_url_text')?.value.trim() ?? '';
        const enabled = /^https:\/\/text\.novelai\.net\/oa(?:\/v1)?\/?$/.test(url);
        const saved = byId('generic_model_textgenerationwebui')?.value;
        syncOptions(byId('generic_model_select'), textModels, enabled, saved);
        syncOptions(byId('generic_model_fill'), textModels, enabled);
    }

    function syncImages() {
        const list = byId('sd_model');
        const enabled = byId('sd_source')?.value === 'novel';
        // ST clears the list before loading its own models and picking a default.
        if (enabled && !list?.options.length) return;
        syncOptions(list, imageModels, enabled, SillyTavern.getContext().extensionSettings.sd?.model);
    }

    const textObserver = new MutationObserver(syncText);
    const imageObserver = new MutationObserver(syncImages);
    function attach() {
        textObserver.disconnect();
        imageObserver.disconnect();
        for (const id of ['generic_model_select', 'generic_model_fill']) {
            if (byId(id)) textObserver.observe(byId(id), { childList: true });
        }
        if (byId('sd_model')) imageObserver.observe(byId('sd_model'), { childList: true });
        syncText();
        syncImages();
    }

    $(document).on('input change', '#generic_api_url_text', syncText);
    $(document).on('change', '#sd_source', syncImages);
    eventSource.on(eventTypes.APP_READY, attach);
    eventSource.on(eventTypes.SETTINGS_LOADED, attach);
    $(attach);
})();
