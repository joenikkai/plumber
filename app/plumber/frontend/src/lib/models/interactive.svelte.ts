export type ChildID = "tools" | "gesso" | "inspector";

type HTMLPointerEvent = PointerEvent & {
    currentTarget: EventTarget & HTMLButtonElement;
};
interface HandleNumber { 
    get: () => number;
    set: (w: number) => void;
};
export class ThreePanelLayout {
    #tools_width = $state(280);
    #gesso_width = $state(280);
    #inspector_width = $state(280);
    #parent_width = $state(900);
    #is_dragging = $state(false);
    #startX = 0;
    #startWidth = 0;
    #pointerId: number | null = null;
    #handle: HTMLButtonElement | null = null;
    #active_div: ChildID | undefined = $state();

    #min_px = 100;
    #max_px = $derived(this.#parent_width * 0.4);
    readonly #gapTotal = 8; // two `gap-1` gaps (0.25rem × 2 @ 16px root);

    readonly #parent_id = "canvas" as const;
    readonly #tools_id = "tools" as const;
    readonly #gesso_id = "gesso" as const;
    readonly #inspector_id = "inspector" as const;

    readonly #map = {
        "tools":     { get: () => this.#tools_width,     set: (w: number) => { this.#tools_width = w; } },
        "gesso":     { get: () => this.#gesso_width,     set: (w: number) => { this.#gesso_width = w; } },
        "inspector": { get: () => this.#inspector_width, set: (w: number) => { this.#inspector_width = w; } },
    };

    get ChildIDs() { return [this.#tools_id, this.#gesso_id, this.#inspector_id] as const; }
    get IsDragging() { return this.#is_dragging; }
    get ParentID() { return this.#parent_id; }
    get ToolsWidth() { return this.#tools_width; }
    get GessoWidth() { return this.#gesso_width; }
    get InspectorWidth() { return this.#inspector_width; }
    get ParentWidth() { return this.#parent_width; }

    set ToolsWidth(w: number) { this.#tools_width = w; }
    set GessoWidth(w: number) { this.#gesso_width = w; }
    set InspectorWidth(w: number) { this.#inspector_width = w; }
    set ParentWidth(w: number) {
        this.#parent_width = w;
        this.#reclamp();
    }

    HandlePointerDown(e: HTMLPointerEvent, id: ChildID) {
        const entry:HandleNumber = this.#map[id]!;
        if (!entry) return;
        if (this.#pointerId !== null) return; // one pointer at a time
        e.preventDefault();

        this.#pointerId = e.pointerId;
        this.#is_dragging = true;
        this.#active_div = id;
        this.#startX = e.clientX;
        this.#startWidth = entry.get();
        this.#handle = e.currentTarget;
        this.#handle.setPointerCapture(e.pointerId);
    }

    HandlePointerMove(e: HTMLPointerEvent, id: ChildID) {
        if (!this.#is_dragging || e.pointerId !== this.#pointerId) return;
        if (id !== this.#active_div) return;

        // tools lives on the left (drag right = wider)
        // inspector lives on the right (drag left = wider)
        const sign = id === this.#inspector_id ? -1 : 1;
        const delta = sign * (e.clientX - this.#startX);

        this.#applyWidth(id, this.#startWidth + delta);
    }

    HandlePointerUp(e: HTMLPointerEvent, id: ChildID) {
        if (e.pointerId !== this.#pointerId) return;
        this.#endDrag();
    }

    HandlePointerCancel(e: HTMLPointerEvent, id: ChildID) {
        if (e.pointerId !== this.#pointerId) return;
        this.#endDrag();
    }

    #endDrag() {
        this.#is_dragging = false;
        this.#active_div = undefined;
        if (this.#handle && this.#pointerId !== null &&
            this.#handle.hasPointerCapture(this.#pointerId)) {
            this.#handle.releasePointerCapture(this.#pointerId);
        }
        this.#handle = null;
        this.#pointerId = null;
    }

    /**
     * Apply a proposed width to `targetId` while enforcing:
     *   tools + gesso + inspector + gaps  ≤  parent
     *   gesso ≥ min  (gesso absorbs first via flex-grow)
     *   the opposite outer sibling shrinks next if gesso would hit min
     */
    #applyWidth(targetId: ChildID, desiredWidth: number) {
        const minW = this.#min_px;
        const maxW = this.#max_px;
        const gapTotal = this.#gapTotal;
        const parent = this.#parent_width;

        const target = this.#map[targetId]!;
        const otherId: ChildID | null =
            targetId === this.#tools_id ? this.#inspector_id :
            targetId === this.#inspector_id ? this.#tools_id :
            null;
        const other = otherId ? this.#map[otherId]! : null;

        // 1. Clamp the target to its own [min, max]
        let newTarget = Math.min(maxW, Math.max(minW, desiredWidth));

        // 2. Absolute ceiling: leave room for `other` at min AND `gesso` at min
        const absoluteMax = parent - gapTotal - minW - (other ? minW : 0);
        newTarget = Math.max(minW, Math.min(newTarget, absoluteMax));

        // 3. If gesso would drop below min, shrink the opposite sibling
        if (other) {
            const otherW = other.get();
            const maxOtherAllowed = parent - gapTotal - newTarget - minW;
            if (otherW > maxOtherAllowed) {
                other.set(Math.max(minW, maxOtherAllowed));
            }
        }

        // 4. Commit
        target.set(newTarget);

        // 5. Keep gesso in sync with what flex-grow will produce
        const otherAfter = other ? other.get() : 0;
        this.#gesso_width = Math.max(minW, parent - gapTotal - newTarget - otherAfter);
    }

    /** Re-clamp when the container itself resizes. */
    #reclamp() {
        const minW = this.#min_px;
        const gapTotal = this.#gapTotal;
        const parent = this.#parent_width;

        const maxOuterSum = parent - gapTotal - minW; // leave gesso its min
        let excess = this.#tools_width + this.#inspector_width - maxOuterSum;

        if (excess > 0) {
            // shrink inspector first, then tools
            const fromInspector = Math.min(excess, this.#inspector_width - minW);
            this.#inspector_width -= fromInspector;
            excess -= fromInspector;

            if (excess > 0) {
                const fromTools = Math.min(excess, this.#tools_width - minW);
                this.#tools_width -= fromTools;
            }
        }

        this.#gesso_width = Math.max(
            minW,
            parent - gapTotal - this.#tools_width - this.#inspector_width,
        );
    }
}