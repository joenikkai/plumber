import { CircleBounce, HandHeart, LayoutFreeform, MousePointerClick, MoveVertical, Pointer, Rotate3d, SquareSparkles, TrainHighSpeed, WandSparkles } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO, CVGESSO_CURSOR } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "motion_and_timing"
    | "visual_polish"
    | "layout_and_responsiveness"
    | "interactive_states_and_theming"
    | "gestures_and_touch"
    | "reveal"
    | "scrolling"
    | "native_patterns_and_feel"
    | "advanced_visuals"
    | "performance"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "motion_and_timing",
    "visual_polish",
    "layout_and_responsiveness",
    "interactive_states_and_theming",
    "gestures_and_touch",
    "scrolling",
    "native_patterns_and_feel",
    "advanced_visuals",
    "performance",
] as const;

const ResourceMap = {
    "motion_and_timing":{Icon: CircleBounce, PlumberComponent:PlumberTerminatingComponent,},
    "visual_polish": { Icon: WandSparkles, PlumberComponent: PlumberTerminatingComponent,},
    "layout_and_responsiveness": { Icon: LayoutFreeform, PlumberComponent: PlumberTerminatingComponent,},
    "interactive_states_and_theming": { Icon: MousePointerClick, PlumberComponent: PlumberTerminatingComponent,},
    "gestures_and_touch": { Icon: Pointer, PlumberComponent: PlumberTerminatingComponent,},
    "reveal": { Icon: SquareSparkles, PlumberComponent: PlumberTerminatingComponent,},
    "scrolling": { Icon: MoveVertical, PlumberComponent: PlumberTerminatingComponent,},
    "native_patterns_and_feel": { Icon: HandHeart, PlumberComponent: PlumberTerminatingComponent,},
    "advanced_visuals": { Icon: Rotate3d, PlumberComponent: PlumberTerminatingComponent,},
    "performance": { Icon: TrainHighSpeed, PlumberComponent: PlumberTerminatingComponent,},
};

export class CVGessoDesign extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"motion_and_timing",
            default_state:"motion_and_timing",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_CURSOR,
        });
    }
}