import { MessageCircle } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO_COLLABORATE } from "$lib/models/constants.data";


type CanvasGessoState_t = "comment"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "comment",
] as const;

const ResourceMap = {
    "comment":{Icon: MessageCircle, },
};

export class CVGessoCollaborate extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"comment",
            default_state:"comment",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_COLLABORATE,
        });
    }
}

/**
 * TODO: This feature will be used for people to talk to each other with for collaborations
 */