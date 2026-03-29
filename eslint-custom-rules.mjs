const noTypeAssertionRule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        'Warn about TypeScript type assertions (as operator), except "as const"',
    },
    fixable: null,
    schema: [],
  },
  create(context) {
    return {
      TSAsExpression(node) {
        if (
          node.typeAnnotation.type === "TSTypeReference" &&
          node.typeAnnotation.typeName.name === "const"
        ) {
          return;
        }
        context.report({
          node,
          message:
            'Avoid using type assertions ("as"). Consider using type guards or proper typing instead.',
        });
      },
    };
  },
};

export default {
  rules: {
    "no-type-assertion": noTypeAssertionRule,
  },
};
