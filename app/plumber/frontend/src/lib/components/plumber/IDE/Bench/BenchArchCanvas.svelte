<script lang="ts">
    import type { UINode } from "$lib/canvas/index.svelte";
    import { InteractiveWidth } from "$lib/models/interactive.svelte";
    import { setContext } from "svelte";
    import CanvasGesso from "../Canvas/CanvasGesso.svelte";
    import CanvasInspector from "../Canvas/CanvasInspector.svelte";
    import CanvasTools from "../Canvas/CanvasTools.svelte";
    import { UITREE } from "$lib/models/constants.data";

    const HandleToolsWidth = new InteractiveWidth("tools", 1);
    const HandleInspectorWidth = new InteractiveWidth("inspector", -1);

    let containerW = $state(0);

    // gap-1 = 0.25rem = 4px, two gaps between three columns.
    const GAP_PX = 8;
    const MIN_FRAC = 0.2;
    const MAX_FRAC = 0.4;

    $effect(() => {
        if (containerW <= 0) return;
        const avail = Math.max(0, containerW - GAP_PX);
        const minPx = avail * MIN_FRAC;
        const maxPx = avail * MAX_FRAC;
        HandleToolsWidth.SetBounds(minPx, maxPx);
        HandleInspectorWidth.SetBounds(minPx, maxPx);
    });

    let UITree = $state<UINode>({
        tag: "root",
        id: "app",
        x: 0,
        y: 0,
        width: 400,
        height: 400,
        background: "#aaa",
        borderRadius: 16,
        children: [
            {
                tag: "div",
                x: 0,
                y: 0,
                width: 100,
                height: 100,
                background: "blue",
                borderRadius: 8,
                children: ["I am a blue box"],
            },
            {
                tag: "div",
                x: 100,
                y: 100,
                width: 100,
                height: 100,
                background: "brown",
                borderRadius: 8,
                children: ["I am a brown box"],
            },
        ],
    });
    // TODO: add a function to retrieve and save this data.

    setContext(UITREE, UITree);
</script>

<section class="w-full h-full flex gap-1" bind:clientWidth={containerW}>
    <div
        class="border border-neutral-800 rounded-md relative overflow-hidden shrink-0"
        id={HandleToolsWidth.ParentID}
        style="width:{HandleToolsWidth.Width}px;"
    >
        {@render DragBar("right-0", HandleToolsWidth)}
        <CanvasTools />
    </div>

    <div
        class="border border-neutral-800 rounded-md grow shrink min-w-0"
        id="canvas_view_port"
        style="min-width:{(containerW - GAP_PX) * MIN_FRAC}px;"
    >
        <CanvasGesso />
    </div>

    <div
        class="border border-neutral-800 rounded-md relative overflow-hidden shrink-0"
        id={HandleInspectorWidth.ParentID}
        style="width:{HandleInspectorWidth.Width}px;"
    >
        {@render DragBar("left-0", HandleInspectorWidth)}
        <CanvasInspector />
    </div>
</section>

{#snippet DragBar(_custom_twcss: string, hw: InteractiveWidth)}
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
        onpointerdown={hw.HandlePointerDown}
        onpointermove={hw.HandlePointerMove}
        onpointerup={hw.HandlePointerUp}
        onpointercancel={hw.HandlePointerCancel}
    >
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
    </button>
{/snippet}

