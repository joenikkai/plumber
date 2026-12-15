import type { UINode } from "./index.svelte";

const default_width = 100;
const default_height = 100;

/**
 * Polygons with uniform Angles
 * square, rectangle, star, hexagon etcha
 * archieved by simplecss
 * An existing image from photoshop
 * is created by adding it as a texture.
 */
export function CreateRectangle(id?:string):UINode {
    return {
        Description: {
            tag: "div",
            id: id ?? "rectangle_001",
            width: default_width,
            height: default_height,
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * Nosharp bends can be a splat.
 * eg. splat, circle, ellipse
 * An existing image from photoshop
 * is created by adding it as a texture.
 */
export function CreateEllipse(id?:string):UINode {
    return {
        Description: {
            tag: "div",
            id: id ?? "ellipse_001",
            width: default_width,
            height: default_height,
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * 1 Dimension etcha
 * An existing image from photoshop
 * is created by adding it as a texture.
 */
export function CreateLine(id?:string):UINode {
    return {
        Description: {
            tag: "div",
            id: id ?? "line_001",
            width: default_width,
            height: default_height,
        },
        Visible: true,
        Locked: false,
    
    };
}

/**
 * free form Polygons
 * An existing image from photoshop
 * is created by adding it as a texture.
 */
export function CreatePolygons(id?:string):UINode {
    return {
        Description: {
            tag: "div",
            id: id ?? "polygons_001",
            width: default_width,
            height: default_height,
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * Pen Draw an SVG.
 * A bird a house ...
 * An existing image from photoshop
 * is created by adding it as a texture.
 */
export function CreateDrawing(id?:string):UINode {
    return {
        Description: {
            tag: "div",
            id: id ?? "drawing_001",
            width: default_width,
            height: default_height,
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * A place to write text
 */

export function CreateTextBox(id?:string):UINode {
    return {
        Description: "Some text here",
        Visible: true,
        Locked: false,
    };
}


/**
 * creates a window or any other wrapper
 * this and section and slice are the  ones used for css layouts
 */

export function CreateFrame(id?:string):UINode {
    return {
        Description: {
            tag: "frame",
            id: id ?? "frame_001",
            x:0,
            y:0,
            width:350,
            height:100,
            background: "#999",
        },
        Visible: true,
        Locked: false,
    };
}


/**
 * This is to make the Frames reusable
 */
export function CreateSection(id?:string) {
    return {
        Description: {
            tag: "section",
            id: id ?? "section_001",
            x:0,
            y:0,
            width:350,
            height:100,
            background: "#999",
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * This is created by bisecting a frame and make it reusable
 */
export function CreateSlice(id?:string) {
    return {
        Description: {
            tag: "section",
            id: id ?? "section_001",
            x:0,
            y:0,
            width:350,
            height:100,
            background: "#999",
        },
        Visible: true,
        Locked: false,
    };
}

/**
 * Create Root Node
 */
export function CreateRootNode(id?:string):UINode {
    let w1 = CreateFrame("window1");
    return {
        Description:{
            tag: "root",
            id: id ?? "app",
            children:[w1],
        },
        Locked: false,
        Visible: true,
    };
}

