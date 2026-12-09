<script lang="ts">
    type HandleEventFuncParams_t = PointerEvent & {
        currentTarget: EventTarget & HTMLButtonElement;
    };

    class InteractiveWidth {
        // 0.20–0.40 of the container's usable width, kept in sync via setBounds().
        #width = $state(280);
        #isDragging = $state(false);
        #startX = 0;
        #startWidth = 0;
        #pointerId: number | null = null;
        #handle: HTMLButtonElement | null = null;
        #minPx = 0;
        #maxPx = Infinity;

        readonly #parent_id: string;
        readonly #sign: 1 | -1;

        constructor(parent_id: string, sign: 1 | -1 = 1) {
            this.#parent_id = parent_id;
            this.#sign = sign;
        }

        /** Called whenever the container resizes. Re-clamps #width into the new range. */
        SetBounds(minPx: number, maxPx: number) {
            this.#minPx = minPx;
            this.#maxPx = maxPx;
            this.#width = Math.min(this.#maxPx, Math.max(this.#minPx, this.#width));
        }

        HandlePointerDown = (e: HandleEventFuncParams_t) => {
            if (this.#pointerId !== null) return;   // one pointer at a time
            e.preventDefault();
            this.#pointerId = e.pointerId;
            this.#isDragging = true;
            this.#startX = e.clientX;
            this.#startWidth = this.#width;
            this.#handle = e.currentTarget;
            this.#handle.setPointerCapture(e.pointerId);
        };

        HandlePointerMove = (e: HandleEventFuncParams_t) => {
            if (!this.#isDragging || e.pointerId !== this.#pointerId) return;
            const delta = this.#sign * (e.clientX - this.#startX);
            this.#width = Math.min(
                this.#maxPx,
                Math.max(this.#minPx, this.#startWidth + delta),
            );
        };

        HandlePointerUp = (e: HandleEventFuncParams_t) => {
            if (e.pointerId !== this.#pointerId) return;
            this.#endDrag();
        };

        HandlePointerCancel = (e: HandleEventFuncParams_t) => {
            if (e.pointerId !== this.#pointerId) return;
            this.#endDrag();
        };

        #endDrag() {
            this.#isDragging = false;
            if (this.#handle && this.#pointerId !== null &&
                this.#handle.hasPointerCapture(this.#pointerId)) {
                this.#handle.releasePointerCapture(this.#pointerId);
            }
            this.#handle = null;
            this.#pointerId = null;
        }

        get Width() { return this.#width; }
        get IsDragging() { return this.#isDragging; }
        get ParentID() { return this.#parent_id; }
    }

    const HandleToolsWidth     = new InteractiveWidth("tools",      1);
    const HandleInspectorWidth = new InteractiveWidth("inspector", -1);

    let containerW = $state(0);

    // gap-1 = 0.25rem = 4px, two gaps between three columns.
    const GAP_PX = 8;
    const MIN_FRAC = 0.20;
    const MAX_FRAC = 0.40;

    $effect(() => {
        if (containerW <= 0) return;
        const avail = Math.max(0, containerW - GAP_PX);
        const minPx = avail * MIN_FRAC;
        const maxPx = avail * MAX_FRAC;
        HandleToolsWidth.SetBounds(minPx, maxPx);
        HandleInspectorWidth.SetBounds(minPx, maxPx);
    });
</script>

<section class="w-full h-full flex gap-1" bind:clientWidth={containerW} >
    <div
        class="border border-neutral-600 rounded-md relative overflow-hidden shrink-0"
        id={HandleToolsWidth.ParentID}
        style="width:{HandleToolsWidth.Width}px;">
        {@render DragBar("right-0", HandleToolsWidth)}
    </div>

    <div
        class="border border-neutral-600 rounded-md grow shrink min-w-0"
        id="canvas_view_port"
        style="min-width:{(containerW - GAP_PX) * MIN_FRAC}px;">
    </div>

    <div
        class="border border-neutral-600 rounded-md relative overflow-hidden shrink-0"
        id={HandleInspectorWidth.ParentID}
        style="width:{HandleInspectorWidth.Width}px;">
        {@render DragBar("left-0", HandleInspectorWidth)}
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
        onpointercancel={hw.HandlePointerCancel}>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
    </button>
{/snippet}