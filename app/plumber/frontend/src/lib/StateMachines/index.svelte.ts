import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";
import { CircleSmall, type LucideProps } from "@lucide/svelte";
import type { Component } from "svelte";





interface Resource_t {
    Icon:Component<LucideProps,{},"">;
    Description:string;
    PlumberComponent?:Component;
};

type ResourceMap_t<State_t extends string> = Partial<Record<State_t,Resource_t>>;

interface NavigatorObject_t {
    key:string;
    value:any;
};

interface NavigatorOptions_t<State_t extends string>{
    init:State_t;
    objects:NavigatorObject_t[]
    possible_states: State_t[];
    resource_map:ResourceMap_t<State_t>;
    default_state:State_t;
    serialize_key:string;
};

export class StateNavigator<State_t extends string> {
    #state = $state<State_t>("" as State_t);
    #objects = $state<NavigatorObject_t[]>([]);
    #resource_map:ResourceMap_t<State_t> = $state<ResourceMap_t<State_t>>({});
    readonly #possible_states:State_t[];
    readonly #default_state:State_t;
    readonly #serialize_key:string;

    constructor(opt:NavigatorOptions_t<State_t>) {
        this.#state = opt.init;
        this.#objects = opt.objects;
        this.#possible_states = opt.possible_states;
        this.#resource_map = opt.resource_map;
        this.#default_state = opt.default_state;
        this.#serialize_key = opt.serialize_key;
    }
    
    get PossibleStates() {return this.#possible_states;}
    
    get State() {return this.#state;}
    
    SetIcon(state:State_t,icon:Component<LucideProps,{},"">) {
        let resource = this.#resource_map[state];
        if (resource) {resource.Icon = icon}
    }
    
    GetIcon(state?:State_t) {
        return (
            this.#resource_map[state]?.Icon ??
            this.#resource_map[this.#state]?.Icon ??
            this.#resource_map[this.#default_state]?.Icon ?? 
            CircleSmall
        );
    }

    GetComponent (state?:State_t) {
        return (
            this.#resource_map[state]?.PlumberComponent ??
            this.#resource_map[this.#state]?.PlumberComponent ??
            this.#resource_map[this.#default_state]?.PlumberComponent ?? 
            PlumberTerminatingComponent
        );
    }
    
    Describe(state:State_t) {
        return (
            this.#resource_map[state]?.Description ??
            'undescribed'
        );
    }

    SerializeState () {
        let snapshot = {
            state:this.#state,
            objects:this.#objects
        };
        localStorage.setItem(this.#serialize_key,JSON.stringify(snapshot));
    }
    
    DeserializeState () {
        let raw = localStorage.getItem(this.#serialize_key);

        try {
            if (raw) {
                let snapshot:Partial<{state:State_t,objects:{key:string,value:any}}> = JSON.parse(raw);

                if (
                    snapshot.state !== undefined && 
                    this.#possible_states.includes(snapshot.state)
                ) {
                    this.#state = snapshot["state"];
                }
                if (Array.isArray(snapshot.objects)) {
                    this.#objects = snapshot["objects"];
                }
            }
        } catch (error) {
            return;
        }

        
    }

    Toggle(state?:State_t) {
        if (state !== undefined) {
            this.#state = state;
            return 
        }
        if (this.#possible_states.length > 1) {
            let idx = this.#possible_states.indexOf(this.#state);
            this.#state = this.#possible_states[(idx + 1) % this.#possible_states.length]
        }
    }

    NewObject(key:string,value:any) {
        let object = this.#objects.find((v) => v.key === key);
        if (object) {
            object.value = value;
            return;
        }
        this.#objects = [{key,value}, ...this.#objects]
    }

    DeleteObject(key:string) {
        this.#objects = this.#objects.filter(v => v.key !== key);
    }
};