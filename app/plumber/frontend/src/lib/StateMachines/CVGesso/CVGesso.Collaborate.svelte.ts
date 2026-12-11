import { AudioLines, MessageCircle, MessagesCircle, Presentation, UserRoundGroup } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
import { CVGESSO_COLLABORATE } from "$lib/models/constants.data";


type CanvasGessoState_t = "comment"
    | "chat"
    | "voice"
    | "video"
    | "present"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "comment",
    "chat",
    "voice",
    "video",
    "present"
] as const;

const ResourceMap = {
    "comment": { Icon: MessageCircle, Description: "Add a comment",},
    "chat":    { Icon: MessagesCircle, Description: "Chat with a colleague",},
    "voice":   { Icon: AudioLines, Description: "Start a group voice char",},
    "video":   { Icon: UserRoundGroup, Description: "Start a meeting",},
    "present": { Icon: Presentation, Description: "Show your presentation",},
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