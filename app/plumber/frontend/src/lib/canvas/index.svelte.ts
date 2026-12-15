import type { TreeDataItem } from "@huyhoaqtr/shadcn-tree";
import { Box, Text } from "leafer-ui";


/**
 *  User Interface Intermediate Representation
 */

/**
 * Geometric Desription
 */
type UIDescription = string | number | {
    tag: string;
    id: string;

    x?: number;
    y?: number;

    width?: number;
    height?: number;
    background?: string;

    borderRadius?: number;

    color?:string;

    children?: UINode[];
};

export interface UINode {
    Description:UIDescription;
    /**
     * Locked means cannot be adited
     */
    Locked:boolean;
    Visible:boolean;
}

export function BuildUITree(node: UINode) {
    const {Description} = node
    if (typeof Description === 'string' || typeof Description === 'number' ) {
        return new Text({text:Description});
    }
    let box = new Box({
        x: Description.x,
        y: Description.y,
        width: Description.width,
        height:Description.height,
        fill: Description.background,
        cornerRadius: Description.borderRadius,
    });
    if (Description.children && Description.children.length > 0) {
        for (const child of Description.children) {
            box.add(BuildUITree(child));
        }
    }
    return box;
}

// export function toTreeData(nodes: UINode[]): TreeDataItem[] {
//     return nodes.map((node, index) => {
//         if (typeof node === "string" || typeof node === "number") {
//         return { id: `leaf-${index}`, name: String(node) };
//         }
//         return {
//         id: node.id,
//         name: `${node.tag} (${node.id})`, // Customize the display name
//         children: toTreeData(node.children),
//         };
//     });
// }
