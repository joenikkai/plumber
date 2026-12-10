import { AlignCenterVertical, CaseSensitive, Contrast, ExclamationMark, GraphHub, ListCollapse, Lock, Metronome, PersonHeight, PersonsHoldingHands, RulerDimensionLine, Scaling, TextWrap } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import {CVGESSO_CURSOR } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "hierachy"
    | "contrast"
    | "scale"
    | "line_height"
    | "letter_spacing"
    | "alignment"
    | "pairing"
    | "color_and_emphasis"
    | "case"
    | "rhythm_and_spacing"
    | "line_breaks_and_wrapping"
    | "detail"
    | "restraint"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "hierachy",
    "contrast",
    "scale",
    "line_height",
    "letter_spacing",
    "alignment",
    "pairing",
    "color_and_emphasis",
    "case",
    "rhythm_and_spacing",
    "line_breaks_and_wrapping",
    "detail",
    "restraint",
] as const;

const ResourceMap = {
    "hierachy":{Icon: GraphHub, PlumberComponent:PlumberTerminatingComponent,},
    "contrast": { Icon: Contrast, PlumberComponent: PlumberTerminatingComponent,},
    "scale": { Icon: Scaling, PlumberComponent: PlumberTerminatingComponent,},
    "line_height": { Icon: PersonHeight, PlumberComponent: PlumberTerminatingComponent,},
    "letter_spacing": { Icon: RulerDimensionLine, PlumberComponent: PlumberTerminatingComponent,},
    "alignment": { Icon: AlignCenterVertical, PlumberComponent: PlumberTerminatingComponent,},
    "pairing": { Icon: PersonsHoldingHands, PlumberComponent: PlumberTerminatingComponent,},
    "color_and_emphasis": { Icon: ExclamationMark, PlumberComponent: PlumberTerminatingComponent,},
    "case": { Icon: CaseSensitive, PlumberComponent: PlumberTerminatingComponent,},
    "rhythm_and_spacing": { Icon: Metronome, PlumberComponent: PlumberTerminatingComponent,},
    "line_breaks_and_wrapping": { Icon: TextWrap, PlumberComponent: PlumberTerminatingComponent,},
    "detail": { Icon: ListCollapse, PlumberComponent: PlumberTerminatingComponent,},
    "restraint": { Icon: Lock, PlumberComponent: PlumberTerminatingComponent,},
};

export class CVGessoCursor extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"hierachy",
            default_state:"hierachy",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_CURSOR,
        });
    }
}