<script lang="ts">
    import ChevronUp from "@lucide/svelte/icons/chevron-up";
    import {ChevronDown, ChevronsDownUpOffset, DraftingCompass,X} from "@lucide/svelte"
    import Button from "$lib/components/ui/button/button.svelte";
    // import ""
    import { Window } from "@wailsio/runtime";
    import { PROJECT_NAME } from "$lib/models/constants.data";
    class MaximisedState {
        #is_maximised:boolean = $state<boolean>(false)
        constructor(is_maximised:boolean){this.#is_maximised = is_maximised}
        Toggle(v?:boolean) {
            if (v!==undefined) {
                this.#is_maximised = v;
            }
            this.#is_maximised = !this.#is_maximised
            return this.#is_maximised;
        }
        ToggleMaximize () { 
            console.log(this.IsMaximized)
            if(!this.Toggle()) {
                Window.UnMaximise();
            } else {
                Window.Maximise();
            }
        };
        get IsMaximized() {
            return this.#is_maximised;
        }
    };

    let State: MaximisedState = new MaximisedState(false)


</script>
<section
class="
w-full h-fit 

z-10 
shadow-md
shadow-neutral-950

p-2

flex

justify-between
items-center

select-none

cursor-grab
active:cursor-grabbing
" 
style="--wails-draggable:drag;">
    <div class="w-fit h-fit flex">
        <Button class="w-4 h-4 flex justify-center items-center cursor-pointer" style="--wails-draggable:nodrag;" onclick={() => Window.Close()}><X/></Button>
        <Button class="w-4 h-4 flex justify-center items-center cursor-pointer" style="--wails-draggable:nodrag;" onclick={() => State.ToggleMaximize()}><ChevronsDownUpOffset/></Button>
        <Button class="w-4 h-4 flex justify-center items-center cursor-pointer" style="--wails-draggable:nodrag;" onclick={() => Window.Minimise()}><ChevronDown/></Button>
    </div>
    <p class=" text-xs uppercase font-bold"> {PROJECT_NAME}</p>
    <div 
    class="
    w-8 h-8
    text-blue-400
    cursor-pointer
    ">
        <DraftingCompass/>
    </div>
</section>