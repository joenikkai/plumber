import { Box, Text } from "leafer-ui";


/**
 *  Data Intermediate Representation
 */
export type UINode = string | number | {
    tag: string;
    id: string;

    x: number;
    y: number;

    width: number;
    height: number;
    background: string;

    borderRadius?: number;

    color?:string;

    children: UINode[];
};

export function BuildUITree(node: UINode) {
    if (typeof node === 'string' || typeof node === 'number' ) {
        return new Text({text:node});
    }
    let box = new Box({
        x: node.x,
        y: node.y,
        width: node.width,
        height:node.height,
        fill: node.background,
        cornerRadius: node.borderRadius,
    });
    if (node.children.length > 0) {
        for (const child of node.children) {
            box.add(BuildUITree(child));
        }
    }
    return box;
}
