import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";
import { CircleSmall, type LucideProps } from "@lucide/svelte";
import type { Component } from "svelte";





interface Resource_t {
    Icon:Component<LucideProps,{},"">;
    Description:string;
    PlumberComponent?:Component;
};

type ResourceMap_t<State_t extends string> = Record<State_t,Resource_t>;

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
    #resource_map:ResourceMap_t<State_t>|null = $state<ResourceMap_t<State_t>|null>(null);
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
        if (this.#resource_map !== null) {
            this.#resource_map[state].Icon = icon;
        }
        return CircleSmall;
    }
    GetIcon(state?:State_t) {
        if (this.#resource_map !== null) {
            return this.#resource_map[state ?? this.#state].Icon ?? this.#resource_map[this.#default_state].Icon;
        }
        return CircleSmall;
    }
    GetComponent (state?:State_t) {
        let component:Component = PlumberTerminatingComponent;
        if (this.#resource_map !== null) {
            let query_val = this.#resource_map[state ?? this.#state].PlumberComponent ?? this.#resource_map[this.#default_state].PlumberComponent
            if (query_val !== undefined) {
                component = query_val;
            }
        }
        return component;
    }
    Describe(state:State_t) {
        if (this.#resource_map !== null) { return this.#resource_map[state].Description; }
        return 'undescribed';
    }

    SerializeState () {
        let snapshot = JSON.stringify({state:this.#state,objects:this.#objects});
        window.localStorage.setItem(this.#serialize_key,snapshot);
    }
    DeserializeState () {
        let snapshot = window.localStorage.getItem(this.#serialize_key);
        if (snapshot !== null) {
            let raw_data = JSON.parse(snapshot);
            this.#state = raw_data["state"];
            this.#objects = raw_data["objects"];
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
};