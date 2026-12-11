import { CircleBounce, HandHeart, LayoutFreeform, MousePointerClick, MoveVertical, Pointer, Rotate3d, SquareSparkles, TrainHighSpeed, WandSparkles } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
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
    "motion_and_timing":              { Icon: CircleBounce,      Description: "Motion an Timing",},
    "visual_polish":                  { Icon: WandSparkles,      Description: "Visual Polish",},
    "layout_and_responsiveness":      { Icon: LayoutFreeform,    Description: "Layout and Responsiveness",},
    "interactive_states_and_theming": { Icon: MousePointerClick, Description: "Interactivity and Theming",},
    "gestures_and_touch":             { Icon: Pointer,           Description: "Gestures, Touch and Haptics",},
    "reveal":                         { Icon: SquareSparkles,    Description: "Reveal",},
    "scrolling":                      { Icon: MoveVertical,      Description: "Scrolling",},
    "native_patterns_and_feel":       { Icon: HandHeart,         Description: "Native Patterns and Feel",},
    "advanced_visuals":               { Icon: Rotate3d,          Description: "Advanced Visuals",},
    "performance":                    { Icon: TrainHighSpeed,    Description: "Performance",},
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