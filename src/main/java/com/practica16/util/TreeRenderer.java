package com.practica16.util;

import edu.stanford.nlp.trees.Tree;

public class TreeRenderer {

    public static String render(Tree tree) {
        if (tree == null) {
            return "(empty)";
        }
        StringBuilder sb = new StringBuilder();
        renderNode(tree, sb, "", true);
        return sb.toString();
    }

    private static void renderNode(Tree tree, StringBuilder sb, String prefix, boolean isLast) {
        sb.append(prefix);
        sb.append(isLast ? "\\-- " : "|-- ");

        if (tree.isLeaf()) {
            sb.append(tree.label().value());
            sb.append("\n");
            return;
        }

        sb.append(tree.label().value());
        sb.append("\n");

        Tree[] children = tree.children();
        for (int i = 0; i < children.length; i++) {
            String childPrefix = prefix + (isLast ? "    " : "|   ");
            renderNode(children[i], sb, childPrefix, i == children.length - 1);
        }
    }

    public static String renderBracketed(Tree tree) {
        if (tree == null) {
            return "(empty)";
        }
        return tree.pennString();
    }
}
