<script lang="ts">
    import ImageViewer from "$lib/components/ImageViewer.svelte";
    import OCRComparison from "$lib/components/OCRComparison.svelte";

    let { data } = $props();
    let { documents, models, ocrData } = data;

    let selectedDocName = $state(documents.length > 0 ? documents[0].name : "");
    let leftModelName = $state(models.length > 0 ? models[0].name : "");
    let rightModelName = $state(
        models.length > 1
            ? models[1].name
            : models.length > 0
              ? models[0].name
              : "",
    );

    let selectedDoc = $derived(
        documents.find((d) => d.name === selectedDocName),
    );

    let leftText = $derived(
        selectedDocName && leftModelName
            ? ocrData[leftModelName]?.[selectedDocName]
            : "",
    );
    let rightText = $derived(
        selectedDocName && rightModelName
            ? ocrData[rightModelName]?.[selectedDocName]
            : "",
    );

    let leftInfo = $derived(models.find((m) => m.name === leftModelName)?.info);
    let rightInfo = $derived(
        models.find((m) => m.name === rightModelName)?.info,
    );
</script>

<div class="app-container">
    <header>
        <h1>OCR Comparison</h1>
        <div class="controls">
            <label>
                Document:
                <select bind:value={selectedDocName}>
                    {#each documents as doc}
                        <option value={doc.name}>{doc.name}</option>
                    {/each}
                </select>
            </label>

            <label>
                Left Model:
                <select bind:value={leftModelName}>
                    {#each models as model}
                        <option value={model.name}>{model.name}</option>
                    {/each}
                </select>
            </label>

            <label>
                Right Model:
                <select bind:value={rightModelName}>
                    {#each models as model}
                        <option value={model.name}>{model.name}</option>
                    {/each}
                </select>
            </label>
        </div>
    </header>

    <main>
        <div class="left-pane">
            {#if selectedDoc}
                <ImageViewer
                    src={selectedDoc.imagePath}
                    alt={selectedDoc.name}
                />
            {:else}
                <div class="placeholder">Select a document</div>
            {/if}
        </div>
        <div class="right-pane">
            <OCRComparison
                leftModel={leftModelName}
                rightModel={rightModelName}
                {leftText}
                {rightText}
                {leftInfo}
                {rightInfo}
            />
        </div>
    </main>
</div>

<style>
    .app-container {
        display: flex;
        flex-direction: column;
        height: 100vh;
        background: var(--color-bg);
    }

    header {
        padding: 15px 20px;
        background: var(--color-surface);
        border-bottom: 1px solid var(--color-border);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    h1 {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--color-text);
    }

    .controls {
        display: flex;
        gap: 20px;
    }

    label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.9rem;
        color: var(--color-text-muted);
    }

    select {
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        color: var(--color-text);
        padding: 5px 10px;
        border-radius: 4px;
        outline: none;
    }

    select:focus {
        border-color: var(--color-primary);
    }

    main {
        flex: 1;
        display: flex;
        overflow: hidden;
        padding: 20px;
        gap: 20px;
    }

    .left-pane {
        /* flex: 1; */
        width: 34%;
        /* border-right: 1px solid var(--color-border); Removed border, using gap */
        position: relative;
        background: var(--color-surface);
        border-radius: 8px;
        overflow: hidden;
        box-shadow:
            0 1px 3px 0 rgb(0 0 0 / 0.1),
            0 1px 2px -1px rgb(0 0 0 / 0.1);
    }

    .right-pane {
        /* flex: 2; */
        width: 66%;
        display: flex;
        flex-direction: column;
    }

    .placeholder {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        color: var(--color-text-muted);
    }
</style>
