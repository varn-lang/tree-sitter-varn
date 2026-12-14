# tree-sitter-varn

[Tree-sitter](https://tree-sitter.github.io) grammar for [Varn](https://github.com/varn-lang/varn).

It targets syntax highlighting, folding, indentation and structural editing, so it is
deliberately more permissive than the compiler's parser: it accepts the shape of every
construct, not only programs the checker would pass.

**Coverage.** `scripts/scan-corpus.sh` parses every `.vn` file in `varn-lang/varn`
(`std/`, `examples/`, `tests/`, minus the intentionally invalid `tests/errors` and
`tests/planned`): 748 of 751 files parse without an `ERROR` or `MISSING` node.

## Differential against the compiler

`scripts/differential.mjs` parses every file with both the compiler (`vn inspect phases -p ast`,
looking only at lexer and parser diagnostics) and this grammar, and lists the files where they
disagree. `scripts/differential.allow` records the known disagreements as a ratchet: a new
one fails, and so does one that no longer applies. Most of the 96 entries are `tests/errors`
fixtures for constructs that Varn rejects with a rule that is not purely syntactic, which a
highlighting grammar does not enforce.

## Known limitations

- `x as T ? a : b` and `x is T ? a : b` read `T?` as a nullable type, so the ternary fails
  to parse. Parenthesize the type test: `(x is T) ? a : b`.
- A union type directly after `is` inside an interpolation (`${x is str[] | int[]}`).

## Queries

`queries/` ships `highlights.scm`, `locals.scm`, `folds.scm` and `indents.scm`.
Capture names follow the Neovim / nvim-treesitter conventions.

## Develop

```sh
npm install -g tree-sitter-cli
tree-sitter generate
tree-sitter test
scripts/scan-corpus.sh path/to/varn
node scripts/check-syntax.mjs path/to/varn/syntax/tokens.json
```

`check-syntax.mjs` compares the grammar's keywords and operators with `syntax/tokens.json`,
which `cargo xtask syntax` generates from the compiler's own token table. CI runs it against
`varn-lang/varn@main`, so the grammar cannot drift from the lexer unnoticed.

Template strings use a small external scanner (`src/scanner.c`) so `//` and whitespace
inside the text are not read as comments.

The generated parser under `src/` is committed; CI fails if it is stale.

Licensed under Apache-2.0.
