# Technique map

Search the corresponding bundled corpus for the filenames below. Each corpus section identifies its original source path. These are selection hints, not guarantees that an example fits a particular jail.

| Constraint or primitive | Search terms / source name | Check before using |
| --- | --- | --- |
| Python builtins removed | `retrieving-builtins`, `gi_frame`, `ag_frame`, `__globals__` | Reachable frames/functions; evaluation context; loaded `site`; dict versus module |
| Python parentheses filtered | `without-parenthesis`, `decorators`, `magic-methods` | `eval` versus `exec`; definitions and newlines; callable names and descriptor behavior |
| Python letters/digits/strings filtered | `unicode-bypass`, `create-digits`, `create-char-and-string` | Filter before/after normalization; identifier NFKC; exact allowed code points |
| Python assignment restricted | `good-to-know`, walrus | Python >= 3.8; expressions/AST nodes allowed; length budget |
| Python existing module reachable | `finding-sinks-from-modules`, `object-walker` | Actual installed version and reachable attributes; objectwalker is optional, not included |
| Python code mutation | `code-object-override` | Writable function `__code__`; closure/free-variable compatibility; version-specific code objects |
| Pickle restrictions | `pickle-cheat-sheet`, `pickle-with-only-one-global` | Unpickler implementation, allowed globals, opcode/protocol and Python version |
| Format-string access | `format-string` | Attribute/index traversal versus actual calls; available root objects |
| C punctuation/alphabet restrictions | `diagraphs`, `trigraphs`, `without-lower-letters`, `without-alphabeat` | Exact compiler/standard; digraph spelling; trigraphs disabled in many modes and removed in C23 |
| C entry point restrictions | `main-without-symbols`, `without-main`, `asm-tricks` | Compiler/linker flags, ABI, architecture, hosted versus freestanding environment |
| C number/string construction | `create-int`, `create-char-and-string` | Signedness, integer widths, character set, UB and implementation-defined behavior |
| Bash character/word filter | `without-alphabeat`, `ifs-split`, `globbing-tricks` | Expansion order, quoting, available filesystem entries, Bash versus other shells |
| Bash environment control | `bash-env`, `ld-preload`, `ps-inject` | Environment forwarding; subprocess/interactive startup behavior; dynamic loader restrictions |
| Bash indirection/descriptors | `nameref-hijack`, `fd-trick`, `bash-xtracefd` | Bash version; arithmetic evaluation; writable or already open descriptors |
| Bash readline/time behavior | `inputrc-inject`, `timeformat-rce`, `alpine-bugs` | Interactive readline; quoting and assignment-time versus use-time expansion; libc and shell version |

Environment-variable examples are especially context-dependent. Attribute an effect to the stage that performs evaluation; do not infer that merely assigning a string to a variable causes it to be re-evaluated as shell code.
