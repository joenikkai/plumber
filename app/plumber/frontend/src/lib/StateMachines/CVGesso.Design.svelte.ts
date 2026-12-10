import { CircleBounce, HandHeart, LayoutFreeform, MousePointerClick, MoveVertical, Pointer, Rotate3d, SquareSparkles, TrainHighSpeed, WandSparkles } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO_DESIGN } from "$lib/models/constants.data";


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
    "motion_and_timing":{Icon: CircleBounce, },
    "visual_polish": { Icon: WandSparkles, },
    "layout_and_responsiveness": { Icon: LayoutFreeform, },
    "interactive_states_and_theming": { Icon: MousePointerClick, },
    "gestures_and_touch": { Icon: Pointer, },
    "reveal": { Icon: SquareSparkles, },
    "scrolling": { Icon: MoveVertical, },
    "native_patterns_and_feel": { Icon: HandHeart, },
    "advanced_visuals": { Icon: Rotate3d, },
    "performance": { Icon: TrainHighSpeed, },
};

export class CVGessoDesign extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"motion_and_timing",
            default_state:"motion_and_timing",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_DESIGN,
        });
    }
}