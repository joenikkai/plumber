import { AlignCenterVertical, CaseSensitive, Contrast, ExclamationMark, GraphHub, ListCollapse, Lock, Metronome, PersonHeight, PersonsHoldingHands, RulerDimensionLine, Scaling, TextWrap } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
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
    "hierachy":                 { Icon: GraphHub,            Description: "Hierachy",},
    "contrast":                 { Icon: Contrast,            Description: "Contrast",},
    "scale":                    { Icon: Scaling,             Description: "Scale",},
    "line_height":              { Icon: PersonHeight,        Description: "Line Height",},
    "letter_spacing":           { Icon: RulerDimensionLine,  Description: "Letter Spacing",},
    "alignment":                { Icon: AlignCenterVertical, Description: "Alignment",},
    "pairing":                  { Icon: PersonsHoldingHands, Description: "Pairing",},
    "color_and_emphasis":       { Icon: ExclamationMark,     Description: "Color and Emphasis",},
    "case":                     { Icon: CaseSensitive,       Description: "Case",},
    "rhythm_and_spacing":       { Icon: Metronome,           Description: "Rhythm and Spacing",},
    "line_breaks_and_wrapping": { Icon: TextWrap,            Description: "Line Breaks and Wrapping",},
    "detail":                   { Icon: ListCollapse,        Description: "Detail",},
    "restraint":                { Icon: Lock,                Description: "Restraint",},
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