/**
 * Tree-sitter grammar for Varn.
 *
 * Varn is statically typed with a TypeScript-like surface. This grammar targets
 * syntax highlighting, folding, indentation and structural editing, so it is
 * deliberately more permissive than the compiler's parser: it accepts every
 * construct the language has, not only the programs the checker would pass.
 */

/* eslint-disable arrow-parens, camelcase, no-undef */

const PREC = {
  COMMA: -1,
  ASSIGN: 0,
  TERNARY: 1,
  NULLISH: 2,
  OR: 3,
  AND: 4,
  BIT_OR: 5,
  BIT_XOR: 6,
  BIT_AND: 7,
  EQUAL: 8,
  REL: 9,
  RANGE: 10,
  SHIFT: 11,
  ADD: 12,
  MULTIPLY: 13,
  EXP: 14,
  CAST: 15,
  UNARY: 16,
  AWAIT: 17,
  POSTFIX: 18,
  NEW: 19,
  CALL: 20,
  MEMBER: 21,
};

// Keywords that are only reserved in some positions; elsewhere they are names.
const SOFT_KEYWORDS = [
  'get', 'set', 'async', 'of', 'from', 'type', 'on', 'out', 'is', 'as', 'mut',
];

module.exports = grammar({
  name: 'varn',

  externals: $ => [$._template_chars],

  extras: $ => [$.comment, /\s/],

  word: $ => $.identifier,

  supertypes: $ => [
    $.statement,
    $.declaration,
    $.expression,
    $.primary_expression,
    $.type,
    $.pattern,
  ],

  inline: $ => [
    $._statement_end,
    $._property_name,
    $._type_name,
  ],

  conflicts: $ => [
    [$.call_expression, $.new_expression, $.member_expression],
    [$.type_predicate, $.nullable_type],
    [$.nullable_type, $.conditional_type],
    [$.nullable_type, $.ternary_expression],
    [$.cast_expression, $.nullable_type],
    [$.is_expression, $.nullable_type],
    [$.method_definition, $._soft_identifier, $.method_signature],
    [$.method_definition, $._soft_identifier, $.arrow_function, $.method_signature],
    [$.enum_body],
    [$.call_expression, $.new_expression, $.member_expression, $.subscript_expression],
    [$.expression, $.call_expression],
    [$.binary_expression, $.type_arguments],
    [$.primary_expression, $.type_arguments],
    [$.match_pattern],
    [$.match_body],
    [$.implements_clause],
    [$.extends_clause],
    [$.arguments],
    [$.array_pattern],
    [$.array],
    [$.object_pattern],
    [$.statement_block, $.object_type],
    [$.type_predicate, $.primary_expression, $.named_type],
    [$.type_predicate, $.this, $.this_type],
    [$.index_signature],
    [$.type_predicate, $.conditional_type],
    [$.type_predicate, $.member_type],
    [$.method_definition, $.primary_expression, $.property_signature, $.method_signature],
    [$.method_definition, $.primary_expression, $.method_signature],
    [$.empty_statement, $.object_type],
    [$.object, $.match_pattern, $.object_pattern],
    [$.formal_parameters, $.enum_member],
    [$.type_predicate, $.primary_expression],
    [$.type_predicate, $.this],
    [$.primary_expression, $.match_pattern, $.pattern],
    [$.primary_expression, $.match_pattern, $.pattern, $.named_type],
    [$.array, $.match_pattern, $.array_pattern, $.tuple_type],
    [$.array, $.match_pattern, $.array_pattern],
    [$.shorthand_property_identifier, $.match_pattern, $.shorthand_property_identifier_pattern],
    [$.object, $.match_pattern, $.object_pattern, $.object_type],
    [$.object, $.match_pattern],
    [$.array_pattern, $.tuple_type],
    [$.object_pattern, $.object_type],
    [$.method_signature],
    [$.array, $.array_pattern, $.tuple_type],
    [$.object, $.object_pattern, $.object_type],
    [$.property_signature],
    [$.method_definition, $.method_signature],
    [$.primary_expression, $.mapped_type],
    [$.type_predicate, $.named_type],
    [$.type_predicate, $.this_type],
    [$.match_pattern, $.tuple_type],
    [$.array, $.match_pattern, $.tuple_type],
    [$.array, $.match_pattern],
    [$.shorthand_property_identifier, $.match_pattern],
    [$.object, $.match_pattern, $.object_type],
    [$.match_pattern, $.object_type],
    [$.named_type, $.tuple_type],
    [$.pattern, $.named_type],
    [$.parameter, $.this_type],
    [$.enum_member],
    [$.assignment_expression, $.assignment_pattern],
    [$.primary_expression, $.named_type, $.tuple_type],
    [$.primary_expression, $.pattern, $.named_type],
    [$.parameter, $.this, $.this_type],
    [$._soft_identifier, $.arrow_function, $.function_type],
    [$.modifier, $.mapped_type],
    [$.object, $.object_type],
    [$.function_declaration, $.function_expression],
    [$.do_statement],
    [$._initializer, $.assignment_expression],
    [$.for_in_statement, $.variable_declarator],
    [$.type_alias_declaration],
    [$._expressions, $.pair],
    [$.computed_property_name, $.array],
    [$.primary_expression, $.match_pattern, $.named_type],
    [$.match_pattern, $.named_type],
    [$.unary_minus, $.literal_type],
    [$.primary_expression, $.match_pattern, $.literal_type],
    [$.match_pattern, $.literal_type],
    [$.enum_declaration],
    [$.interface_declaration],
    [$.class_declaration, $.class_expression],
    [$._heritage_type, $.type],
    [$.primary_expression, $.template_literal_type],
    [$.primary_expression, $.literal_type],
    [$.this, $.this_type],
    [$._soft_identifier, $.function_type],
    [$.field_definition],
    [$.class_expression],
    [$.parameter, $.rest_pattern],
    [$.decorator, $.decorator_call_expression],
    [$.for_in_statement, $.primary_expression],
    [$._module_export_name, $.shorthand_property_identifier, $.shorthand_property_identifier_pattern],
    [$.import_specifier, $._soft_identifier],
    [$.assignment_expression, $.rest_pattern],
    [$.extension_declaration, $._soft_identifier],
    [$.throw_statement],
    [$.variable_declarator],
    [$.lexical_declaration],
    [$._soft_identifier, $.function_expression],
    [$.parameter, $.this],
    [$.export_statement],
    [$.import_statement],
    [$.primary_expression, $.pattern, $.shorthand_property_identifier_pattern],
    [$.primary_expression, $.shorthand_property_identifier, $.shorthand_property_identifier_pattern],
    [$.method_definition, $.primary_expression],
    [$.method_definition, $._soft_identifier],
    [$.method_definition, $._soft_identifier, $.arrow_function],
    [$.expression_statement],
    [$.modifier, $._soft_identifier],
    [$.function_declaration, $._soft_identifier, $.function_expression],
    [$._soft_identifier, $.arrow_function],
    [$.continue_statement],
    [$.break_statement],
    [$.type_alias_declaration, $._soft_identifier],
    [$.primary_expression, $.pattern],
    [$.primary_expression, $.parameter],
    [$.primary_expression, $._soft_identifier],
    [$.pattern, $._soft_identifier],
    [$.parameter, $._soft_identifier],
    [$.object, $.object_pattern],
    [$.array, $.array_pattern],
    [$.object, $.statement_block],
    [$.named_type, $.primary_expression],
    [$.named_type, $._soft_identifier],
    [$.named_type, $.member_type],
    [$.shorthand_property_identifier, $.shorthand_property_identifier_pattern],
    [$.tuple_type, $.array],
    [$.type_parameter, $.named_type],
    [$.function_type, $.primary_expression],
    [$.function_type, $.parameter],
    [$.class_member, $.class_member],
    [$.arrow_function, $.primary_expression],
    [$.call_expression, $.type_arguments],
    [$.member_expression, $.primary_expression],
    [$.expression, $.match_pattern],
    [$.match_pattern, $._soft_identifier],
    [$.match_pattern, $.primary_expression],
    [$.enum_variant, $._soft_identifier],
    [$.enum_member, $.enum_variant],
    [$.enum_member, $._soft_identifier],
  ],

  rules: {
    program: $ => seq(optional($.hash_bang_line), repeat($.statement)),

    hash_bang_line: _ => /#!.*/,

    // ───────────────────────── statements ─────────────────────────

    statement: $ => choice(
      $.export_statement,
      $.import_statement,
      $.declaration,
      $.expression_statement,
      $.statement_block,
      $.if_statement,
      $.switch_statement,
      $.for_statement,
      $.for_in_statement,
      $.while_statement,
      $.do_statement,
      $.try_statement,
      $.with_statement,
      $.break_statement,
      $.continue_statement,
      $.return_statement,
      $.throw_statement,
      $.empty_statement,
      $.labeled_statement,
    ),

    _statement_end: _ => ';',

    declaration: $ => choice(
      $.function_declaration,
      $.class_declaration,
      $.struct_declaration,
      $.interface_declaration,
      $.enum_declaration,
      $.type_alias_declaration,
      $.namespace_declaration,
      $.extension_declaration,
      $.lexical_declaration,
    ),

    empty_statement: _ => ';',

    expression_statement: $ => seq($._expressions, optional(';')),

    statement_block: $ => prec.right(seq('{', repeat($.statement), '}', optional(';'))),

    labeled_statement: $ => prec.dynamic(-1, seq(
      field('label', $._soft_identifier), ':', field('body', $.statement),
    )),

    // imports / exports

    import_statement: $ => seq(
      'import',
      choice(
        seq($.import_clause, 'from', field('source', $.string)),
        field('source', $.string),
      ),
      optional(';'),
    ),

    import_clause: $ => choice(
      $.namespace_import,
      $.named_imports,
      seq($._soft_identifier, optional(seq(',', choice($.namespace_import, $.named_imports)))),
    ),

    namespace_import: $ => seq('*', 'as', $._soft_identifier),

    named_imports: $ => seq('{', commaSep($.import_specifier), '}'),

    import_specifier: $ => seq(
      optional('type'),
      choice(
        seq(field('name', $._module_export_name), 'as', field('alias', $._soft_identifier)),
        field('name', $._module_export_name),
      ),
    ),

    _module_export_name: $ => choice($._soft_identifier, $.string),

    export_statement: $ => choice(
      seq(repeat($.decorator), 'export', '*', optional(seq('as', $._module_export_name)), 'from', field('source', $.string), optional(';')),
      seq(repeat($.decorator), 'export', $.export_clause, optional(seq('from', field('source', $.string))), optional(';')),
      seq(repeat($.decorator), 'export', optional('default'), choice($.declaration, seq($.expression, optional(';')))),
    ),

    export_clause: $ => seq('{', commaSep($.export_specifier), '}'),

    export_specifier: $ => seq(
      field('name', $._module_export_name),
      optional(seq('as', field('alias', $._module_export_name))),
    ),

    // control flow

    if_statement: $ => prec.right(seq(
      'if',
      field('condition', $._condition),
      field('consequence', $.statement),
      optional(seq('else', field('alternative', $.statement))),
    )),

    switch_statement: $ => seq(
      'switch',
      field('value', $.parenthesized_expression),
      field('body', $.switch_body),
    ),

    switch_body: $ => seq('{', repeat(choice($.switch_case, $.switch_default)), '}'),

    switch_case: $ => seq(
      'case',
      field('value', $._expressions),
      ':',
      repeat($.statement),
    ),

    switch_default: $ => seq('default', ':', repeat($.statement)),

    for_statement: $ => seq(
      'for',
      '(',
      field('initializer', choice($.lexical_declaration, $.expression_statement, $.empty_statement)),
      field('condition', choice($.expression_statement, $.empty_statement)),
      field('increment', optional($._expressions)),
      ')',
      field('body', $.statement),
    ),

    for_in_statement: $ => seq(
      'for',
      optional('await'),
      '(',
      choice(
        field('left', choice($.pattern, $.parenthesized_expression)),
        seq(field('kind', choice('let', 'const', 'var', 'using')), field('left', $.pattern)),
      ),
      field('operator', choice('in', 'of')),
      field('right', $._expressions),
      ')',
      field('body', $.statement),
    ),

    _condition: $ => choice($.parenthesized_expression, $.binding_condition),

    binding_condition: $ => seq(
      '(',
      field('kind', choice('let', 'const', 'var')),
      field('name', $.pattern),
      optional($.type_annotation),
      '=',
      field('value', $._expressions),
      ')',
    ),

    while_statement: $ => seq('while', field('condition', $._condition), field('body', $.statement)),

    do_statement: $ => seq(
      'do',
      field('body', $.statement),
      'while',
      field('condition', $.parenthesized_expression),
      optional(';'),
    ),

    try_statement: $ => seq(
      'try',
      field('body', $.statement_block),
      optional($.catch_clause),
      optional($.finally_clause),
    ),

    catch_clause: $ => seq(
      'catch',
      optional(seq('(', field('parameter', $.pattern), optional($.type_annotation), ')')),
      field('body', $.statement_block),
    ),

    finally_clause: $ => seq('finally', field('body', $.statement_block)),

    with_statement: $ => seq('with', field('object', $.parenthesized_expression), field('body', $.statement)),

    break_statement: $ => seq('break', optional(field('label', $._soft_identifier)), optional(';')),

    continue_statement: $ => seq('continue', optional(field('label', $._soft_identifier)), optional(';')),

    return_statement: $ => prec.right(seq('return', optional($._expressions), optional(';'))),

    throw_statement: $ => seq('throw', $._expressions, optional(';')),

    // ──────────────────────── declarations ────────────────────────

    lexical_declaration: $ => seq(
      optional('await'),
      field('kind', choice('let', 'const', 'var', 'using')),
      commaSep1($.variable_declarator),
      optional(';'),
    ),

    variable_declarator: $ => seq(
      field('name', $.pattern),
      optional('!'),
      optional($.type_annotation),
      optional($._initializer),
    ),

    _initializer: $ => seq('=', field('value', $.expression)),

    decorator: $ => seq(
      '@',
      choice(
        $._soft_identifier,
        alias($.decorator_member_expression, $.member_expression),
        alias($.decorator_call_expression, $.call_expression),
      ),
    ),

    decorator_member_expression: $ => seq(
      field('object', choice($._soft_identifier, alias($.decorator_member_expression, $.member_expression))),
      '.',
      field('property', $._soft_identifier),
    ),

    decorator_call_expression: $ => seq(
      field('function', choice($._soft_identifier, alias($.decorator_member_expression, $.member_expression))),
      field('arguments', $.arguments),
    ),

    function_declaration: $ => prec.right(seq(
      repeat($.decorator),
      repeat($.modifier),
      optional('async'),
      'function',
      optional('*'),
      field('name', $._soft_identifier),
      optional($.type_parameters),
      $.formal_parameters,
      optional($._return_type),
      choice(field('body', $.statement_block), optional(';')),
    )),

    modifier: _ => choice(
      'declare', 'native', 'static', 'abstract', 'override', 'readonly',
      'public', 'private', 'protected', 'mut', 'out',
    ),

    _return_type: $ => seq(':', choice($.type, $.type_predicate)),

    type_predicate: $ => seq(field('name', choice($._soft_identifier, 'this')), 'is', field('type', $.type)),

    formal_parameters: $ => seq('(', optional(seq(commaSep1($.parameter), optional(','))), ')'),

    parameter: $ => seq(
      repeat($.decorator),
      repeat($.modifier),
      choice(
        seq('...', field('pattern', $.pattern)),
        field('pattern', choice($.pattern, 'this')),
      ),
      optional('?'),
      optional($.type_annotation),
      optional($._initializer),
    ),

    type_annotation: $ => seq(':', $.type),

    class_declaration: $ => prec.right(seq(
      repeat($.decorator),
      repeat($.modifier),
      'class',
      field('name', $._soft_identifier),
      optional($.type_parameters),
      optional($.formal_parameters),
      optional($.class_heritage),
      field('body', $.class_body),
      optional(';'),
    )),

    class_heritage: $ => choice(
      seq($.extends_clause, optional($.implements_clause)),
      seq($.implements_clause, optional($.extends_clause)),
    ),

    extends_clause: $ => seq('extends', commaSep1(field('value', $._heritage_type))),

    implements_clause: $ => seq('implements', commaSep1($._heritage_type)),

    _heritage_type: $ => choice($.generic_type, $.named_type, $.member_type, $.call_expression),

    struct_declaration: $ => prec.right(seq(
      repeat($.decorator),
      repeat($.modifier),
      'struct',
      field('name', $._soft_identifier),
      optional($.type_parameters),
      optional($.class_heritage),
      field('body', $.class_body),
      optional(';'),
    )),

    class_body: $ => seq('{', repeat($.class_member), '}'),

    class_member: $ => choice(
      $.method_definition,
      $.field_definition,
      $.static_block,
      $.index_signature,
      ';',
    ),

    static_block: $ => seq('static', $.statement_block),

    index_signature: $ => seq(
      repeat($.modifier),
      '[',
      field('name', $._soft_identifier),
      ':',
      field('index_type', $.type),
      ']',
      $.type_annotation,
      optional(choice(';', ',')),
    ),

    field_definition: $ => seq(
      repeat($.decorator),
      repeat($.modifier),
      field('name', $._property_name),
      optional(choice('?', '!')),
      optional($.type_annotation),
      optional($._initializer),
      optional(choice(';', ',')),
    ),

    method_definition: $ => prec.right(seq(
      repeat($.decorator),
      repeat($.modifier),
      optional('async'),
      optional(choice('get', 'set', '*')),
      field('name', $._property_name),
      optional('?'),
      optional($.type_parameters),
      $.formal_parameters,
      optional($._return_type),
      choice(field('body', $.statement_block), optional(choice(';', ','))),
    )),

    _property_name: $ => choice(
      $._soft_identifier,
      $.private_property_identifier,
      $.string,
      $.number,
      $.computed_property_name,
      'constructor',
    ),

    private_property_identifier: _ => /#[\p{L}_$][\p{L}\p{N}_$]*/,

    computed_property_name: $ => seq('[', $.expression, ']'),

    interface_declaration: $ => seq(
      repeat($.modifier),
      'interface',
      field('name', $._soft_identifier),
      optional($.type_parameters),
      optional($.extends_clause),
      field('body', $.object_type),
      optional(';'),
    ),

    enum_declaration: $ => seq(
      repeat($.modifier),
      'enum',
      field('name', $._soft_identifier),
      optional($.type_parameters),
      optional($.class_heritage),
      field('body', $.enum_body),
      optional(';'),
    ),

    enum_body: $ => seq('{', commaSep(optional($.enum_member)), optional(seq(';', repeat($.class_member))), '}'),

    enum_member: $ => seq(
      repeat($.decorator),
      field('name', $._property_name),
      optional(seq('(', commaSep(choice(seq($._soft_identifier, ':', $.type), $.type, $.expression)), optional(','), ')')),
      optional(seq('=', field('value', $.expression))),
      optional(choice(',', ';')),
    ),

    enum_variant: $ => $._soft_identifier,

    type_alias_declaration: $ => seq(
      repeat($.modifier),
      'type',
      field('name', $._soft_identifier),
      optional($.type_parameters),
      '=',
      field('value', $.type),
      optional(';'),
    ),

    namespace_declaration: $ => seq(
      repeat($.modifier),
      'namespace',
      field('name', $._soft_identifier),
      field('body', $.statement_block),
    ),

    extension_declaration: $ => seq(
      repeat($.modifier),
      'extension',
      optional(field('name', $._soft_identifier)),
      optional($.type_parameters),
      'on',
      field('target', $.type),
      field('body', $.class_body),
    ),

    // ──────────────────────── expressions ────────────────────────

    expression: $ => choice(
      $.primary_expression,
      $.assignment_expression,
      $.augmented_assignment_expression,
      $.await_expression,
      $.yield_expression,
      $.unary_expression,
      $.binary_expression,
      $.ternary_expression,
      $.update_expression,
      $.new_expression,
      $.cast_expression,
      $.satisfies_expression,
      $.is_expression,
      $.arrow_function,
      $.range_expression,
      $.try_expression,
    ),

    _expressions: $ => choice($.expression, $.sequence_expression),

    sequence_expression: $ => prec.right(PREC.COMMA, seq(
      $.expression, ',', choice($.sequence_expression, $.expression),
    )),

    primary_expression: $ => choice(
      $.this,
      $.super,
      $._soft_identifier,
      $.number,
      $.string,
      $.template_string,
      $.regex,
      $.true,
      $.false,
      $.null,
      $.object,
      $.array,
      $.function_expression,
      $.class_expression,
      $.parenthesized_expression,
      $.member_expression,
      $.subscript_expression,
      $.call_expression,
      $.non_null_expression,
      $.with_expression,
      $.match_expression,
      $.import_meta,
    ),

    import_meta: _ => seq('import', '.', 'meta'),

    this: _ => 'this',
    super: _ => 'super',
    true: _ => 'true',
    false: _ => 'false',
    null: _ => 'null',

    _soft_identifier: $ => choice(
      $.identifier,
      alias(choice(...SOFT_KEYWORDS), $.identifier),
    ),

    identifier: _ => /[\p{L}_$][\p{L}\p{N}_$]*/,

    parenthesized_expression: $ => seq('(', $._expressions, ')'),

    object: $ => prec(1, seq(
      '{',
      commaSep(optional(choice(
        $.pair,
        $.spread_element,
        $.method_definition,
        $.shorthand_property_identifier,
      ))),
      '}',
    )),

    pair: $ => seq(field('key', $._property_name), ':', field('value', $.expression)),

    shorthand_property_identifier: $ => $._soft_identifier,

    spread_element: $ => seq('...', $.expression),

    array: $ => seq('[', commaSep(optional(choice($.expression, $.spread_element))), ']'),

    function_expression: $ => prec.right(seq(
      optional('async'),
      'function',
      optional('*'),
      optional(field('name', $._soft_identifier)),
      optional($.type_parameters),
      $.formal_parameters,
      optional($._return_type),
      field('body', $.statement_block),
    )),

    class_expression: $ => prec.right(seq(
      repeat($.decorator),
      'class',
      optional(field('name', $._soft_identifier)),
      optional($.type_parameters),
      optional($.class_heritage),
      field('body', $.class_body),
    )),

    arrow_function: $ => prec.right(seq(
      optional('async'),
      choice(
        field('parameter', $._soft_identifier),
        seq(
          optional($.type_parameters),
          $.formal_parameters,
          optional($._return_type),
        ),
      ),
      '=>',
      field('body', choice($.expression, $.statement_block)),
    )),

    call_expression: $ => prec.dynamic(1, seq(
      field('function', choice($.primary_expression, $.new_expression)),
      optional(field('type_arguments', $.type_arguments)),
      optional('?.'),
      field('arguments', $.arguments),
    )),

    new_expression: $ => prec.right(PREC.NEW, seq(
      'new',
      field('constructor', choice($.primary_expression, $.new_expression)),
      optional(field('type_arguments', $.type_arguments)),
      optional(field('arguments', $.arguments)),
    )),

    arguments: $ => seq(
      '(',
      commaSep(optional(choice($.named_argument, $.spread_element, $.expression))),
      ')',
    ),

    named_argument: $ => seq(field('name', $._soft_identifier), ':', field('value', $.expression)),

    member_expression: $ => prec(PREC.MEMBER, seq(
      field('object', choice($.primary_expression, $.new_expression)),
      choice('.', '?.', '::'),
      field('property', choice($._soft_identifier, $.private_property_identifier)),
    )),

    subscript_expression: $ => prec.right(PREC.MEMBER, seq(
      field('object', choice($.primary_expression, $.new_expression)),
      choice('[', '?.['),
      field('index', $._expressions), ']',
    )),

    non_null_expression: $ => prec.left(PREC.POSTFIX, seq($.primary_expression, '!')),

    with_expression: $ => prec.left(PREC.POSTFIX, seq(choice($.primary_expression, $.new_expression), 'with', $.object)),

    assignment_expression: $ => prec.right(PREC.ASSIGN, seq(
      field('left', choice($.primary_expression, $.pattern)),
      '=',
      field('right', $.expression),
    )),

    augmented_assignment_expression: $ => prec.right(PREC.ASSIGN, seq(
      field('left', $.primary_expression),
      field('operator', choice(
        '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|=', '>>=', '>>>=', '<<=', '**=', '&&=', '||=', '??=',
      )),
      field('right', $.expression),
    )),

    try_expression: $ => prec.right(PREC.AWAIT, seq('try', $.expression)),

    await_expression: $ => prec.right(PREC.AWAIT, seq('await', $.expression)),

    yield_expression: $ => prec.right(seq(
      'yield',
      choice(seq('*', $.expression), optional($.expression)),
    )),

    unary_expression: $ => prec.left(PREC.UNARY, seq(
      field('operator', choice('!', '~', '-', '+', 'void', 'delete')),
      field('argument', $.expression),
    )),

    update_expression: $ => prec.left(PREC.POSTFIX, choice(
      seq(field('argument', $.expression), field('operator', choice('++', '--'))),
      seq(field('operator', choice('++', '--')), field('argument', $.expression)),
    )),

    binary_expression: $ => choice(
      ...[
        ['&&', PREC.AND],
        ['||', PREC.OR],
        ['??', PREC.NULLISH],
        ['>>', PREC.SHIFT],
        ['>>>', PREC.SHIFT],
        ['<<', PREC.SHIFT],
        ['&', PREC.BIT_AND],
        ['^', PREC.BIT_XOR],
        ['|', PREC.BIT_OR],
        ['|>', PREC.NULLISH],
        ['+', PREC.ADD],
        ['-', PREC.ADD],
        ['*', PREC.MULTIPLY],
        ['/', PREC.MULTIPLY],
        ['%', PREC.MULTIPLY],
        ['<', PREC.REL],
        ['<=', PREC.REL],
        ['==', PREC.EQUAL],
        ['===', PREC.EQUAL],
        ['!=', PREC.EQUAL],
        ['!==', PREC.EQUAL],
        ['>=', PREC.REL],
        ['>', PREC.REL],
        ['in', PREC.REL],
      ].map(([operator, precedence]) =>
        prec.left(precedence, seq(
          field('left', $.expression),
          field('operator', operator),
          field('right', $.expression),
        )),
      ),
      prec.right(PREC.EXP, seq(
        field('left', $.expression),
        field('operator', '**'),
        field('right', $.expression),
      )),
    ),

    range_expression: $ => prec.left(PREC.RANGE, seq(
      field('start', $.expression),
      field('operator', choice('..', '..=')),
      field('end', $.expression),
    )),

    ternary_expression: $ => prec.right(PREC.TERNARY, seq(
      field('condition', $.expression),
      '?',
      field('consequence', $.expression),
      ':',
      field('alternative', $.expression),
    )),

    cast_expression: $ => prec.left(PREC.CAST, seq(
      $.expression,
      'as',
      optional(choice('?', '!')),
      $.type,
    )),

    satisfies_expression: $ => prec.left(PREC.CAST, seq($.expression, 'satisfies', $.type)),

    is_expression: $ => prec.left(PREC.REL, seq(
      $.expression,
      'is',
      choice($.type, $.match_pattern),
    )),

    // match

    match_expression: $ => seq(
      'match',
      field('value', $.parenthesized_expression),
      field('body', $.match_body),
    ),

    match_body: $ => seq('{', commaSep(optional($.match_arm)), '}'),

    match_arm: $ => seq(
      field('pattern', $.match_pattern),
      optional(seq('if', field('guard', $.expression))),
      '=>',
      field('body', choice($.statement_block, $.expression)),
    ),

    match_pattern: $ => prec.left(choice(
      seq($.match_pattern, '|', $.match_pattern),
      seq($._soft_identifier, '@', $.match_pattern),
      seq(
        choice($._soft_identifier, $.member_expression),
        optional(seq('(', commaSep($.match_pattern), optional(','), ')')),
      ),
      seq(choice($._soft_identifier, $.member_expression), '{', commaSep(optional(choice(
        seq($._property_name, optional(seq(':', $.match_pattern))),
        seq('...', optional($._soft_identifier)),
      ))), '}'),
      '_',
      $.number,
      $.string,
      $.true,
      $.false,
      $.null,
      $.regex,
      seq(optional($.unary_minus), $.number, choice('..', '..='), optional(seq(optional($.unary_minus), $.number))),
      seq('[', commaSep(optional(choice($.match_pattern, seq('...', optional($._soft_identifier))))), ']'),
      seq('{', commaSep(optional(choice(
        seq($._property_name, optional(seq(':', $.match_pattern))),
        seq('...', optional($._soft_identifier)),
      ))), '}'),
    )),

    unary_minus: _ => '-',

    // ───────────────────────── patterns ─────────────────────────

    pattern: $ => choice(
      $._soft_identifier,
      $.object_pattern,
      $.array_pattern,
      $.rest_pattern,
      $.member_expression,
      $.subscript_expression,
    ),

    rest_pattern: $ => seq('...', $.pattern),

    object_pattern: $ => seq(
      '{',
      commaSep(optional(choice(
        $.pair_pattern,
        $.rest_pattern,
        $.shorthand_property_identifier_pattern,
        alias($.object_assignment_pattern, $.object_assignment_pattern),
      ))),
      '}',
    ),

    pair_pattern: $ => seq(
      field('key', $._property_name),
      ':',
      field('value', choice($.pattern, $.assignment_pattern)),
    ),

    shorthand_property_identifier_pattern: $ => $._soft_identifier,

    object_assignment_pattern: $ => seq(
      field('left', $.shorthand_property_identifier_pattern),
      '=',
      field('right', $.expression),
    ),

    assignment_pattern: $ => seq(field('left', $.pattern), '=', field('right', $.expression)),

    array_pattern: $ => seq(
      '[',
      commaSep(optional(choice($.pattern, $.assignment_pattern))),
      ']',
    ),

    // ───────────────────────── types ─────────────────────────

    type: $ => choice(
      $.named_type,
      $.member_type,
      $.generic_type,
      $.literal_type,
      $.array_type,
      $.tuple_type,
      $.object_type,
      $.union_type,
      $.intersection_type,
      $.function_type,
      $.parenthesized_type,
      $.nullable_type,
      $.readonly_type,
      $.conditional_type,
      $.keyof_type,
      $.unique_type,
      $.infer_type,
      $.indexed_access_type,
      $.this_type,
      $.mapped_type,
      $.template_literal_type,
    ),

    _type_name: $ => $._soft_identifier,

    named_type: $ => $._type_name,

    member_type: $ => prec.left(seq($.type, '.', $._type_name)),

    generic_type: $ => prec(1, seq(
      field('name', choice($.named_type, $.member_type)),
      $.type_arguments,
    )),

    type_arguments: $ => seq('<', commaSep1($.type), optional(','), '>'),

    type_parameters: $ => seq('<', commaSep1($.type_parameter), optional(','), '>'),

    type_parameter: $ => seq(
      optional(choice('in', 'out', 'const')),
      field('name', $._soft_identifier),
      optional(seq('extends', field('constraint', $.type))),
      optional(seq('=', field('default', $.type))),
    ),

    literal_type: $ => choice(
      $.number,
      seq('-', $.number),
      $.string,
      $.true,
      $.false,
      $.null,
      'void',
    ),

    array_type: $ => prec(PREC.POSTFIX, seq($.type, '[', ']')),

    indexed_access_type: $ => prec(PREC.POSTFIX, seq($.type, '[', $.type, ']')),

    tuple_type: $ => seq('[', commaSep(choice(
      $.type,
      seq('...', $.type),
      seq($._soft_identifier, optional('?'), ':', $.type),
    )), optional(','), ']'),

    object_type: $ => seq(
      '{',
      repeat(choice($.property_signature, $.method_signature, $.index_signature, ',', ';')),
      '}',
    ),

    property_signature: $ => seq(
      repeat($.modifier),
      field('name', $._property_name),
      optional('?'),
      $.type_annotation,
      optional(choice(',', ';')),
    ),

    method_signature: $ => seq(
      repeat($.modifier),
      optional('async'),
      field('name', $._property_name),
      optional('?'),
      optional($.type_parameters),
      $.formal_parameters,
      optional($._return_type),
      optional(choice(',', ';')),
    ),

    union_type: $ => prec.left(PREC.BIT_OR, seq(optional($.type), '|', $.type)),

    intersection_type: $ => prec.left(PREC.BIT_AND, seq(optional($.type), '&', $.type)),

    function_type: $ => prec.right(seq(
      optional('async'),
      optional($.type_parameters),
      $.formal_parameters,
      '=>',
      choice($.type, $.type_predicate),
    )),

    parenthesized_type: $ => seq('(', $.type, ')'),

    nullable_type: $ => prec.dynamic(-1, prec(PREC.POSTFIX, seq($.type, '?'))),

    readonly_type: $ => prec.right(PREC.UNARY, seq('readonly', $.type)),

    keyof_type: $ => prec.right(PREC.UNARY, seq('keyof', $.type)),

    unique_type: $ => prec.right(PREC.UNARY, seq('unique', $.type)),

    infer_type: $ => seq('infer', $._soft_identifier),

    this_type: _ => 'this',

    conditional_type: $ => prec.right(seq(
      $.type, 'extends', $.type, '?', $.type, ':', $.type,
    )),

    mapped_type: $ => seq(
      '{',
      optional('readonly'),
      '[', $._soft_identifier, 'in', $.type, optional(seq('as', $.type)), ']',
      optional('?'),
      optional($.type_annotation),
      optional(choice(',', ';')),
      '}',
    ),

    template_literal_type: $ => $.template_string,

    // ───────────────────────── literals ─────────────────────────

    comment: _ => token(choice(
      seq('//', /[^\r\n]*/),
      seq('/*', /[^*]*\*+([^/*][^*]*\*+)*/, '/'),
    )),

    string: $ => choice(
      $.raw_string,
      seq('"', repeat(choice(alias($._unescaped_double_string_fragment, $.string_fragment), $.escape_sequence)), '"'),
      seq('\'', repeat(choice(alias($._unescaped_single_string_fragment, $.string_fragment), $.escape_sequence)), '\''),
    ),

    raw_string: _ => token(seq('"""', repeat(choice(/[^"]/, /"[^"]/, /""[^"]/)), '"""')),

    _unescaped_double_string_fragment: _ => token.immediate(prec(1, /[^"\\\r\n]+/)),

    _unescaped_single_string_fragment: _ => token.immediate(prec(1, /[^'\\\r\n]+/)),

    escape_sequence: _ => token.immediate(seq(
      '\\',
      choice(
        /[^xu0-7]/,
        /[0-7]{1,3}/,
        /x[0-9a-fA-F]{2}/,
        /u[0-9a-fA-F]{4}/,
        /u\{[0-9a-fA-F]+\}/,
        /\r?\n|\u2028|\u2029/,
      ),
    )),

    template_string: $ => seq(
      '`',
      repeat(choice(
        alias($._template_chars, $.string_fragment),
        $.escape_sequence,
        $.template_substitution,
      )),
      '`',
    ),

    template_substitution: $ => seq('${', $._expressions, '}'),

    regex: $ => seq(
      '/',
      field('pattern', $.regex_pattern),
      token.immediate(prec(1, '/')),
      optional(field('flags', $.regex_flags)),
    ),

    regex_pattern: _ => token.immediate(prec(-1, repeat1(choice(
      seq('[', repeat(choice(seq('\\', /./), /[^\]\n\\]/)), ']'),
      seq('\\', /./),
      /[^/\\\[\n]/,
    )))),

    regex_flags: _ => token.immediate(/[a-z]+/),

    number: _ => {
      const separated = (digits) => seq(digits, repeat(seq(optional('_'), digits)));
      const hex = /[0-9a-fA-F]/;
      const decimalDigits = /[0-9]/;
      const decimal = separated(decimalDigits);
      const exponent = seq(/[eE]/, optional(/[+-]/), decimal);
      const suffix = optional(/[a-zA-Z][a-zA-Z0-9]*/);
      return token(seq(
        choice(
          seq(choice('0x', '0X'), separated(hex)),
          seq(choice('0b', '0B'), separated(/[01]/)),
          seq(choice('0o', '0O'), separated(/[0-7]/)),
          seq(decimal, optional(seq('.', decimal)), optional(exponent)),
          seq('.', decimal, optional(exponent)),
        ),
        suffix,
      ));
    },
  },
});

function commaSep(rule) {
  return optional(commaSep1(rule));
}

function commaSep1(rule) {
  return seq(rule, repeat(seq(',', rule)), optional(','));
}
