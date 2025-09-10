<script>
    import { onMount } from "svelte";
    import { initClientOtel } from "$lib/otel.client.js";

    onMount(() => {
        initClientOtel();
    });
</script>

<slot />
