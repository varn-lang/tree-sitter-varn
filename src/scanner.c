#include "tree_sitter/parser.h"

enum TokenType { TEMPLATE_CHARS };

void *tree_sitter_varn_external_scanner_create(void) { return NULL; }
void tree_sitter_varn_external_scanner_destroy(void *payload) { (void)payload; }
unsigned tree_sitter_varn_external_scanner_serialize(void *payload, char *buffer) {
  (void)payload; (void)buffer;
  return 0;
}
void tree_sitter_varn_external_scanner_deserialize(void *payload, const char *buffer, unsigned length) {
  (void)payload; (void)buffer; (void)length;
}

/* Consumes the literal text of a template string up to a backtick, a `${`
 * or a backslash. Whitespace and `//` are text here, not comments. */
bool tree_sitter_varn_external_scanner_scan(void *payload, TSLexer *lexer, const bool *valid_symbols) {
  (void)payload;
  if (!valid_symbols[TEMPLATE_CHARS]) return false;
  bool has_content = false;
  for (;;) {
    lexer->mark_end(lexer);
    switch (lexer->lookahead) {
      case '\0':
        return false;
      case '`':
      case 0x5c:
        if (has_content) lexer->result_symbol = TEMPLATE_CHARS;
        return has_content;
      case '$':
        lexer->advance(lexer, false);
        if (lexer->lookahead == '{') {
          if (has_content) lexer->result_symbol = TEMPLATE_CHARS;
          return has_content;
        }
        has_content = true;
        break;
      default:
        lexer->advance(lexer, false);
        has_content = true;
    }
  }
}
