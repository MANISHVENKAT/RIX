react: pluginReact,

"react-hooks": pluginReactHooks,

"unused-imports": plugin UnusedImports,

},

rules: {

"no-unused-vars": "off",

"react/jsx-uses-vars": "error",

"react/jsx-uses-react": "error",

"unused-imports/no-unused-imports": "error",

"unused-imports/no-unused-vars": [

"warn",

{

},

vars: "all",

varsIgnore Pattern: "^

args: "after-used",

argsignore Pattern: "^_",

],

"react/prop-types": "off",

"react/react-in-jsx-scope": "off",

"react/no-unknown-property":[

"error",

{ ignore: ["cmdk-input-wrapper",

"toast-close"] },

],

"react-hooks/rules-of-hooks": "error",

},

},

];