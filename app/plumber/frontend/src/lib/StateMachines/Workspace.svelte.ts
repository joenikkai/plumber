import { WORKSPACE } from "$lib/models/constants.data";
import { FileText, GitGraph, Pen, Plus, Settings2, Vault } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import WorkspaceHome from "$lib/components/plumber/IDE/Workspace/WorkspaceHome.svelte";
import WorkspaceArch from "$lib/components/plumber/IDE/Workspace/WorkspaceArch.svelte";
import WorkspaceDocs from "$lib/components/plumber/IDE/Workspace/WorkspaceDocs.svelte";
import WorkspaceVault from "$lib/components/plumber/IDE/Workspace/WorkspaceVault.svelte";
import WorkspaceVersion from "$lib/components/plumber/IDE/Workspace/WorkspaceVersion.svelte";
import WorkspaceSettings from "$lib/components/plumber/IDE/Workspace/WorkspaceSettings.svelte";


type WorkspaceState_t = 
      "home"
    | "arch"
    | "docs"
    | "vault"
    | "version"
    | "settings"
;

const WorkspaceStates:WorkspaceState_t[] = [
    "home",
    "arch",
    "docs",
    "vault",
    "version",
    "settings",
] as const;

const ResourceMap = {
    "home":     { Icon:Plus,      Description: "Home", PlumberComponent:WorkspaceHome,},
    "arch":     { Icon:Pen,       Description: "Architecture", PlumberComponent:WorkspaceArch,},
    "docs":     { Icon:FileText,  Description: "Documentation", PlumberComponent:WorkspaceDocs,},
    "vault":    { Icon:Vault,     Description: "Vault", PlumberComponent:WorkspaceVault,},
    "version":  { Icon:GitGraph,  Description: "Versioning", PlumberComponent:WorkspaceVersion,},
    "settings": { Icon:Settings2, Description: "Settings", PlumberComponent:WorkspaceSettings,},
};

export class Workspace extends StateNavigator<WorkspaceState_t> {
    constructor() {
        super({
            init:"home",
            objects:[{key:"",value:null}],
            possible_states:WorkspaceStates,
            resource_map:ResourceMap,
            default_state:"home",
            serialize_key:WORKSPACE,
        });
    }
}
