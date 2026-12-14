[
  (program)
  (statement_block)
  (function_declaration)
  (function_expression)
  (arrow_function)
  (class_body)
  (method_definition)
] @local.scope

(variable_declarator name: (identifier) @local.definition.var)
(parameter pattern: (identifier) @local.definition.parameter)
(arrow_function parameter: (identifier) @local.definition.parameter)
(function_declaration name: (identifier) @local.definition.function)
(class_declaration name: (identifier) @local.definition.type)
(import_specifier name: (identifier) @local.definition.import)

(identifier) @local.reference
