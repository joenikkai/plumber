<script lang="ts">
    import { Window, Events } from "@wailsio/runtime";
    import {
        ThreePanelLayout,
        type ChildID,
    } from "$lib/models/interactive.svelte";
    import { setContext } from "svelte";
    import CanvasGesso from "../Canvas/CanvasGesso.svelte";
    import CanvasInspector from "../Canvas/CanvasInspector.svelte";
    import CanvasTools from "../Canvas/CanvasTools.svelte";
    import { type UINode } from "$lib/canvas/index.svelte";
    import { UINODE } from "$lib/models/constants.data";
    import { CreateRootNode } from "$lib/canvas/create.svelte";

    const Layout = new ThreePanelLayout();
    const [tools, gesso, inspector] = Layout.ChildIDs;

    let UITree = $state<UINode>(CreateRootNode());
    setContext(UINODE, UITree);

    // Sync Layout.ParentWidth with the Wails window in BOTH directions.
    // $effect runs on mount and re-runs only if any reactive dep changes —
    // here there are none, so it's effectively `onMount`/`onDestroy` with
    // proper cleanup semantics.
    $effect(() => {
        let cancelled = false;

        const sync = async () => {
            try {
                const w = await Window.Width();
                if (cancelled) return;
                if (w > 0) Layout.ParentWidth = w;
            } catch {
                // Window service not ready yet on very first tick — ignore.
                // The initial resize event (or the next call) will fix it.
            }
        };

        // Initial size
        sync();

        // Wails3 emits `window:resize` on window size changes.
        // Handler is `sync` itself (not a wrapper) so it always reads the
        // fresh width; the `cancelled` flag guards against the async
        // continuation after unmount.
        const unsubscribe = Events.On("window:resize", sync);

        return () => {
            cancelled = true;
            // Wails3's Events.On returns an unsubscribe function;
            // some builds return an object with `.off()`. Handle both.
            if (typeof unsubscribe === "function") unsubscribe();
            else if (unsubscribe && typeof (unsubscribe as any).off === "function") {
                (unsubscribe as any).off();
            }
        };
    });
</script>

<!--
    `bind:clientWidth` removed — ParentWidth is now driven by Wails.
    `overflow-hidden` still clips the single frame between a native window
    resize and the resize event arriving.
    `shrink-0` on every panel stops the browser's own flex-shrink from
    momentarily squeezing children below their state widths.
-->
<section class="w-full h-full flex gap-1 overflow-hidden" id="canvas">
    <div
        class="border border-neutral-800 rounded-md relative overflow-hidden shrink-0"
        id={tools}
        style:width="{Layout.ToolsWidth}px"
    >
        {@render DragBar("right-0", tools)}
        <CanvasTools />
    </div>

    <div
        class="border border-neutral-800 rounded-md shrink-0"
        id={gesso}
        style:width="{Layout.GessoWidth}px"
    >
        <CanvasGesso />
    </div>

    <div
        class="border border-neutral-800 rounded-md relative overflow-hidden shrink-0"
        id={inspector}
        style:width="{Layout.InspectorWidth}px"
    >
        {@render DragBar("left-0", inspector)}
        <CanvasInspector />
    </div>
</section>

{#snippet DragBar(_custom_twcss: string, id: ChildID)}
    <button
        class="
            h-full w-2
            bg-neutral-800/80 hover:bg-neutral-700
            p-0.5
            flex flex-col gap-1
            justify-center items-center
            absolute
            cursor-ew-resize
            touch-none select-none
            {_custom_twcss}
        "
        aria-label="Resize panel"
        onpointerdown={(e) => Layout.HandlePointerDown(e, id)}
        onpointermove={(e) => Layout.HandlePointerMove(e, id)}
        onpointerup={(e) => Layout.HandlePointerUp(e, id)}
        onpointercancel={(e) => Layout.HandlePointerCancel(e, id)}
    >
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
    </button>
{/snippet}