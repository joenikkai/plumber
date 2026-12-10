import { AlignCenterVertical, CaseSensitive, Contrast, ExclamationMark, GraphHub, ListCollapse, Lock, Metronome, PersonHeight, PersonsHoldingHands, RulerDimensionLine, Scaling, TextWrap } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import {CVGESSO_TYPOGRAPHY } from "$lib/models/constants.data";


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
    "hierachy":{Icon: GraphHub,},
    "contrast": { Icon: Contrast,},
    "scale": { Icon: Scaling,},
    "line_height": { Icon: PersonHeight,},
    "letter_spacing": { Icon: RulerDimensionLine,},
    "alignment": { Icon: AlignCenterVertical,},
    "pairing": { Icon: PersonsHoldingHands,},
    "color_and_emphasis": { Icon: ExclamationMark,},
    "case": { Icon: CaseSensitive,},
    "rhythm_and_spacing": { Icon: Metronome,},
    "line_breaks_and_wrapping": { Icon: TextWrap,},
    "detail": { Icon: ListCollapse,},
    "restraint": { Icon: Lock,},
};

export class CVGessoTypography extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"hierachy",
            default_state:"hierachy",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_TYPOGRAPHY,
        });
    }
}