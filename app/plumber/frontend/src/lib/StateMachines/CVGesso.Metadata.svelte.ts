import { MessageCircle } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO, CVGESSO_CONTAINER } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "comment"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "comment",
] as const;

const ResourceMap = {
    "comment":{Icon: MessageCircle, PlumberComponent:PlumberTerminatingComponent,},
};

export class CVGessoMetadata extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"comment",
            default_state:"comment",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_CONTAINER,
        });
    }
}

/**
 * TODO: This feature will be used for people to talk to each other with for collaborations
 */