<script lang="ts">
    import { onMount, onDestroy } from "svelte";

    interface Props {
        src: string;
        alt: string;
    }

    let { src, alt } = $props<Props>();
    let elem: HTMLElement;
    let panzoom: any;

    onMount(async () => {
        const { default: Panzoom } = await import("@panzoom/panzoom");
        if (elem) {
            panzoom = Panzoom(elem, {
                maxScale: 5,
                minScale: 0.5,
                startScale: 1,
            });
            elem.parentElement?.addEventListener(
                "wheel",
                panzoom.zoomWithWheel,
            );
        }
    });

    onDestroy(() => {
        if (panzoom && elem && elem.parentElement) {
            elem.parentElement.removeEventListener(
                "wheel",
                panzoom.zoomWithWheel,
            );
        }
    });

    // Reset panzoom when src changes
    $effect(() => {
        if (src && panzoom) {
            setTimeout(() => panzoom.reset(), 100);
        }
    });
</script>

<div class="viewer-container">
    <div class="controls">
        <button onclick={() => panzoom?.zoomIn()}>+</button>
        <button onclick={() => panzoom?.zoomOut()}>-</button>
        <button onclick={() => panzoom?.reset()}>Reset</button>
    </div>
    <div class="image-wrapper">
        <img bind:this={elem} {src} {alt} />
    </div>
</div>

<style>
    .viewer-container {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #000;
        display: flex;
        flex-direction: column;
    }

    .controls {
        position: absolute;
        top: 10px;
        left: 10px;
        z-index: 10;
        display: flex;
        gap: 5px;
    }

    button {
        background: rgba(255, 255, 255, 0.8);
        border: 1px solid #ccc;
        padding: 5px 10px;
        cursor: pointer;
        border-radius: 4px;
        color: #000;
    }

    button:hover {
        background: #fff;
    }

    .image-wrapper {
        flex: 1;
        overflow: hidden;
        display: flex;
    }

    img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    }
</style>
