; Identifiers
(identifier) @variable

(shorthand_property_identifier) @variable
(shorthand_property_identifier_pattern) @variable
(private_property_identifier) @property

(member_expression property: (identifier) @property)
(pair key: (identifier) @property)
(pair_pattern key: (identifier) @property)
(property_signature name: (identifier) @property)
(field_definition name: (identifier) @property)
(named_argument name: (identifier) @variable.parameter)

; Types
(named_type (identifier) @type)
(member_type (identifier) @type)
(type_parameter name: (identifier) @type)
(class_declaration name: (identifier) @type)
(struct_declaration name: (identifier) @type)
(interface_declaration name: (identifier) @type)
(enum_declaration name: (identifier) @type)
(type_alias_declaration name: (identifier) @type)
(namespace_declaration name: (identifier) @module)
(extension_declaration name: (identifier) @type)
(enum_member name: (identifier) @constant)
((identifier) @type
  (#match? @type "^[A-Z][A-Za-z0-9]*$"))
((identifier) @constant
  (#match? @constant "^[A-Z][A-Z0-9_]+$"))

; Functions and calls
(function_declaration name: (identifier) @function)
(function_expression name: (identifier) @function)
(method_definition name: (identifier) @function.method)
(method_signature name: (identifier) @function.method)
(call_expression function: (identifier) @function.call)
(call_expression function: (member_expression property: (identifier) @function.method.call))
(new_expression constructor: (identifier) @type)
(decorator (identifier) @attribute)
(decorator (call_expression function: (identifier) @attribute))

(parameter pattern: (identifier) @variable.parameter)
(arrow_function parameter: (identifier) @variable.parameter)

[(this) (super)] @variable.builtin

; Literals
(string) @string
(raw_string) @string
(template_string) @string
(string_fragment) @string
(escape_sequence) @string.escape
(regex) @string.regexp
(number) @number
[(true) (false)] @boolean
(null) @constant.builtin
(template_substitution ["${" "}"] @punctuation.special)

(comment) @comment
(hash_bang_line) @comment

; Keywords
[
  "let" "const" "var" "using"
  "function" "class" "struct" "interface" "type" "enum" "namespace" "extension" "on"
  "extends" "implements" "constructor"
  "public" "private" "protected" "static" "abstract" "override" "readonly" "mut" "out" "declare" "native"
  "get" "set"
  "new" "delete" "void" "keyof" "infer" "unique" "satisfies" "as" "is" "in" "of" "with"
] @keyword

["async" "await" "yield"] @keyword.coroutine
["return" "throw" "break" "continue"] @keyword.return
["if" "else" "switch" "case" "default" "match"] @keyword.conditional
["for" "while" "do"] @keyword.repeat
["try" "catch" "finally"] @keyword.exception
["import" "export" "from"] @keyword.import

; Operators and punctuation
[
  "=" "+=" "-=" "*=" "/=" "%=" "^=" "&=" "|=" ">>=" ">>>=" "<<=" "**=" "&&=" "||=" "??="
  "==" "===" "!=" "!==" "<" "<=" ">" ">=" "+" "-" "*" "/" "%" "**"
  "&&" "||" "??" "!" "~" "&" "|" "^" "<<" ">>" ">>>" "|>"
  "=>" "?" "?." "::" ".." "..=" "++" "--" "..." "@"
] @operator

["(" ")" "[" "]" "{" "}"] @punctuation.bracket
["," ";" ":" "."] @punctuation.delimiter
