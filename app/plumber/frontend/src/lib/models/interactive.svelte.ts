
type HandleEventFuncParams_t = PointerEvent & {
    currentTarget: EventTarget & HTMLButtonElement;
};

export class InteractiveWidth {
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
