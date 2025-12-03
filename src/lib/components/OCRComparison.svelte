<script lang="ts">
    import { marked } from "marked";
    import * as Diff from "diff";

    interface Props {
        leftModel: string;
        rightModel: string;
        leftText: string;
        rightText: string;
        leftInfo?: string;
        rightInfo?: string;
    }

    let { leftModel, rightModel, leftText, rightText, leftInfo, rightInfo } =
        $props<Props>();

    let viewMode = $state<"markdown" | "raw" | "diff">("markdown");

    let showLeftInfo = $state(false);
    let showRightInfo = $state(false);

    let leftHtml = $derived(marked.parse(leftText || ""));
    let rightHtml = $derived(marked.parse(rightText || ""));

    let diffHtml = $derived.by(() => {
        if (viewMode !== "diff") return "";
        const diff = Diff.diffChars(leftText || "", rightText || "");
        return diff
            .map((part) => {
                const color = part.added
                    ? "green"
                    : part.removed
                      ? "red"
                      : "grey";
                const bg = part.added
                    ? "#dcfce7"
                    : part.removed
                      ? "#fee2e2"
                      : "transparent";
                // For diff view, we want to show raw text differences
                return `<span style="background-color: ${bg}; color: ${part.added || part.removed ? "#0f172a" : "inherit"}">${part.value}</span>`;
            })
            .join("");
    });
</script>

<div class="comparison-container">
    <div class="toolbar">
        <div class="view-selector">
            <button
                class:active={viewMode === "markdown"}
                onclick={() => (viewMode = "markdown")}>Markdown</button
            >
            <button
                class:active={viewMode === "raw"}
                onclick={() => (viewMode = "raw")}>Raw Text</button
            >
            <button
                class:active={viewMode === "diff"}
                onclick={() => (viewMode = "diff")}>Diff</button
            >
        </div>
    </div>

    {#if viewMode === "diff"}
        <div class="diff-view">
            <h3>Diff ({leftModel} vs {rightModel})</h3>
            <pre class="diff-content">{@html diffHtml}</pre>
        </div>
    {:else}
        <div class="split-view">
            <div class="pane">
                <div class="header">
                    <div class="header-top">
                        <h3>{leftModel}</h3>
                        {#if leftInfo}
                            <button
                                class="info-toggle"
                                onclick={() => (showLeftInfo = !showLeftInfo)}
                            >
                                {showLeftInfo ? "Hide Info" : "Show Info"}
                            </button>
                        {/if}
                    </div>
                    {#if leftInfo && showLeftInfo}
                        <div class="info-content">{leftInfo}</div>
                    {/if}
                </div>
                <div class="content">
                    {#if viewMode === "markdown"}
                        <div class="markdown-body">{@html leftHtml}</div>
                    {:else}
                        <pre>{leftText}</pre>
                    {/if}
                </div>
            </div>
            <div class="pane">
                <div class="header">
                    <div class="header-top">
                        <h3>{rightModel}</h3>
                        {#if rightInfo}
                            <button
                                class="info-toggle"
                                onclick={() => (showRightInfo = !showRightInfo)}
                            >
                                {showRightInfo ? "Hide Info" : "Show Info"}
                            </button>
                        {/if}
                    </div>
                    {#if rightInfo && showRightInfo}
                        <div class="info-content">{rightInfo}</div>
                    {/if}
                </div>
                <div class="content">
                    {#if viewMode === "markdown"}
                        <div class="markdown-body">{@html rightHtml}</div>
                    {:else}
                        <pre>{rightText}</pre>
                    {/if}
                </div>
            </div>
        </div>
    {/if}
</div>

<style>
    .comparison-container {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--color-surface);
        color: var(--color-text);
        border-radius: 8px;
        box-shadow:
            0 1px 3px 0 rgb(0 0 0 / 0.1),
            0 1px 2px -1px rgb(0 0 0 / 0.1);
        overflow: hidden;
    }

    .toolbar {
        padding: 10px;
        /* border-bottom: 1px solid var(--color-border); */
        display: flex;
        justify-content: center;
        /* background: var(--color-bg); */
    }

    .view-selector {
        display: flex;
        gap: 5px;
    }

    button {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        color: var(--color-text);
        padding: 5px 15px;
        cursor: pointer;
        border-radius: 6px;
        font-size: 0.9rem;
        transition: all 0.2s;
    }

    button:hover {
        border-color: var(--color-primary);
        color: var(--color-primary);
    }

    button.active {
        background: var(--color-primary);
        border-color: var(--color-primary);
        color: white;
    }

    .split-view {
        display: flex;
        flex: 1;
        overflow: hidden;
    }

    .pane {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border-right: 1px solid var(--color-border);
    }

    .pane:last-child {
        border-right: none;
    }

    .header {
        padding: 15px;
        /* background: var(--color-bg); */
        display: flex;
        flex-direction: column;
        position: relative; /* For absolute dropdown */
        z-index: 5; /* Ensure header stays above content */
        box-shadow:
            0 1px 3px 0 rgb(0 0 0 / 0.1),
            0 1px 2px -1px rgb(0 0 0 / 0.1);
    }

    .header-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .info-toggle {
        padding: 2px 8px;
        font-size: 0.8rem;
    }

    .info-content {
        position: relative;
        font-size: 0.85rem;
        white-space: pre-wrap;
        padding: 0.5em;
        margin-top: 0.5em;
        border-radius: var(--border-radius);
        background-color: var(--color-bg);
        max-height: 200px;
        overflow-y: auto;
    }

    h3 {
        font-size: 1rem;
        font-weight: 600;
        margin: 0;
    }

    .content {
        flex: 1;
        overflow: auto;
        padding: 20px;
    }

    pre {
        white-space: pre-wrap;
        font-family: "Courier New", monospace;
        font-size: 13px;
        line-height: 1.5;
    }

    .diff-view {
        flex: 1;
        overflow: auto;
        padding: 20px;
    }

    .diff-content {
        white-space: pre-wrap;
        font-family: "Courier New", monospace;
        font-size: 13px;
        line-height: 1.5;
    }

    /* Markdown Styles */
    :global(.markdown-body) {
        line-height: 1.6;
        font-size: 15px;
    }
    :global(.markdown-body h1, .markdown-body h2, .markdown-body h3) {
        margin-top: 1.5em;
        margin-bottom: 0.5em;
        color: var(--color-text);
        font-weight: 600;
    }
    :global(.markdown-body p) {
        margin-bottom: 1em;
    }
</style>
