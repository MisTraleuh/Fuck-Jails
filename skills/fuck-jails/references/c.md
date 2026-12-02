# C — complete repository corpus

Original Markdown/MDX and demo contents, including FR/EN variants. Preserve source credits. Presentation imports/tags are not executable instructions. Search by original source path below.


---

## Source: content/docs/c-cheat-sheet/asm-tricks.fr.mdx

---
title: Astuces ASM
description: Astuces ASM
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="asm-tricks-fr" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/asm-tricks.mdx

---
title: ASM tricks
description: ASM tricks
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="asm-tricks" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/bypass-symbols.fr.mdx

---
title: Contourner les symboles
description: Contourner les symboles
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

## Diagraphes

<Demo folder="c-cheat-sheet" name="diagraphs-fr" displayUsage={false} />

## Trigraphes

<Demo folder="c-cheat-sheet" name="trigraphs-fr" displayUsage={false} />

## Main sans `-{}#%>?!`

<Demo folder="c-cheat-sheet" name="main-without-symbols-fr" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/bypass-symbols.mdx

---
title: Bypass Symbols
description: Bypass Symbols
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

## Diagraphs

<Demo folder="c-cheat-sheet" name="diagraphs" displayUsage={false} />

## Trigraphs

<Demo folder="c-cheat-sheet" name="trigraphs" displayUsage={false} />

## Main Without `-{}#%>?!`

<Demo folder="c-cheat-sheet" name="main-without-symbols" displayUsage={false} />



---

## Source: content/docs/c-cheat-sheet/good-to-know.fr.mdx

---
title: Bon a savoir
description: Bon a savoir
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="good-to-know-fr" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/good-to-know.mdx

---
title: Good To Know
description: Good To Know
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="good-to-know" displayUsage={false} />

## Create char & strings

<Demo folder="c-cheat-sheet" name="create-char-and-string" displayUsage={false} />

## Create int

<Demo folder="c-cheat-sheet" name="create-int" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/index.en.mdx

---
title: C Cheat Sheets
description: C Cheat sheets
layout: CCheatSheet
---

import { DocumentNotice } from "@/components/document-notice"

<DocumentNotice title="NOTICE">
  This document will be continuously updated with the latest features and improvements. You can 
  <a href="https://github.com/MisTraleuh/Fuck-Jails/issues/new" className="text-blue-500">contribute to the project</a>
  if you find any issues or have any suggestions.
</DocumentNotice>


---

## Source: content/docs/c-cheat-sheet/index.fr.mdx

---
title: Fiches C
description: Fiches C
layout: CCheatSheet
---

import { DocumentNotice } from "@/components/document-notice"

<DocumentNotice title="NOTICE">
  Ce document sera mis a jour en continu avec les dernieres ameliorations. Tu peux 
  <a href="https://github.com/MisTraleuh/Fuck-Jails/issues/new" className="text-blue-500">contribuer au projet</a>
  si tu trouves des problemes ou si tu as des suggestions.
</DocumentNotice>


---

## Source: content/docs/c-cheat-sheet/index.mdx

---
title: C Cheat Sheets
description: C Cheat sheets
layout: CCheatSheet
---

import { DocumentNotice } from "@/components/document-notice"

<DocumentNotice title="NOTICE">
  This document will be continuously updated with the latest features and improvements. You can 
  <a href="https://github.com/MisTraleuh/Fuck-Jails/issues/new" className="text-blue-500">contribute to the project</a>
  if you find any issues or have any suggestions.
</DocumentNotice>


---

## Source: content/docs/c-cheat-sheet/without-alphabeat.fr.mdx

---
title: Sans alphabet
description: Sans alphabet
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-alphabeat-fr" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/without-alphabeat.mdx

---
title: Without Alphabeat
description: Without Alphabeat
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-alphabeat" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/without-lower-letters.fr.mdx

---
title: Sans minuscules
description: Sans minuscules
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-lower-letters-fr" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/without-lower-letters.mdx

---
title: Without Lower Letters
description: Without Lower Letters
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-lower-letters" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/without-main.fr.mdx

---
title: Sans parentheses
description: Sans parentheses
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-parenthese" displayUsage={false} />


---

## Source: content/docs/c-cheat-sheet/without-main.mdx

---
title: Without Parenthese
description: Without Parenthese
layout: PreviewAndImplementation
---

import { CodeWithNotes } from "@/components/code/code-with-notes"

## !demo

<Demo folder="c-cheat-sheet" name="without-parenthese" displayUsage={false} />


---

## Source: demos/c-cheat-sheet/asm-tricks-fr/content.md

```c -cwn
#include <stdio.h>
#include <stdint.h>

__asm (
".section .rodata\n"
"nop\n"
".incbin \"/etc/passwd\"\n"
);

int main() {
    return 0;
}

// sans main en C mais en asm
#include <stdio.h>
asm(".global main;main:leaq h(%rip),%rdi;call puts;retq");
char h[] = "Hello, World!";
```


---

## Source: demos/c-cheat-sheet/asm-tricks/content.md

```c -cwn
#include <stdio.h>
#include <stdint.h>

__asm (
".section .rodata\n"
"nop\n"
".incbin \"/etc/passwd\"\n"
);

int main() {
    return 0;
}

// without main in c but in asm
#include <stdio.h>
asm(".global main;main:leaq h(%rip),%rdi;call puts;retq");
char h[] = "Hello, World!";
```

---

## Source: demos/c-cheat-sheet/create-char-and-string/content.md

```c -cwn
#include "stdio.h"

// Macros for creating strings
#define STR(x) #x
#define CAT(a, b) a##b
#define HELLO_CAT "he" "llo"

int main(void) {
    // 1. Concatenation of string literals
    // !callout[/\"l\"\"l\"\"o\"/] Every string assignation can be used by a char table like : {..., ..., ..., ..., ...} 
    char s[] = "h""e""l""l""o";
    puts(s);

    // 2. Character table
    char p[] = {'h', 'e', 'l', 'l', 'o'};
    puts(p);

    // 3. Octal escape sequences
    char octal[] = "\150\145\154\154\157";
    puts(octal);

    // 4. Hexadecimal escape sequences
    char hex[] = "\x68\x65\x6C\x6C\x6F";
    puts(hex);

    // !diff -
    ! Depends of the compilor !
    // !diff +
    // 5. Universal character names
    // !diff +
    char unicode[] = "\u0068\u0065\u006C\u006C\u006F";
    // !diff +
    puts(unicode);

    // 9. Using macros with stringify
    char macro_str[] = STR(hello);
    puts(macro_str);

    // 10. Using macros with concatenation
    char macro_cat[] = HELLO_CAT;
    puts(macro_cat);
    
    return 0;
}
```


---

## Source: demos/c-cheat-sheet/create-int/content.md

```c -cwn
#include <stdio.h>

int main() {
    const int h = (((__STDC__)*(__STDC__+__STDC__)+(__STDC__+__STDC__)+(__STDC__+__STDC__)*(__STDC__+__STDC__)+(__STDC__+__STDC__)+(__STDC__+__STDC__)) + (__STDC__)) * ((__STDC__+__STDC__)+(__STDC__+__STDC__)) * (__STDC__+__STDC__);
    const int e = (__CHAR_BIT__ +__LITTLE_ENDIAN__+ __LITTLE_ENDIAN__)*(__SIZEOF_POINTER__+__STDC_HOSTED__+__STDC_HOSTED__) + __STDC_HOSTED__;
    const int l = (__SCHAR_MAX__)-(((__BOOL_WIDTH__+__FLT16_MAX_10_EXP__))-(__STDC_UTF_16__-__SIZEOF_PTRDIFF_T__));
    const int o = (__INT_FAST64_WIDTH__*__GCC_ATOMIC_WCHAR_T_LOCK_FREE)-(__SHRT_WIDTH__+__FLT16_HAS_INFINITY__);
    printf("%s\n", (char []){h, e, l, l, o, 0});
}
```


---

## Source: demos/c-cheat-sheet/diagraphs-fr/content.md

```c -cwn
/*
Diagraphes:
<% : {
%> : }
<: : [
:> : ]
%: : #
%:%: : ##
<%: : {#
%>% : }#
*/

%:include <stdio.h>

int main()
<%
    char s<::> = "J'aime les diagraphes! Thx MisTrale";
    puts(s);
    return 0;
%>
```


---

## Source: demos/c-cheat-sheet/diagraphs/content.md

```c -cwn
/*
Diagraphs:
<% : {
%> : }
<: : [
:> : ]
%: : #
%:%: : ##
<%: : {#
%>% : }#
*/

%:include <stdio.h>

int main()
<%
    char s<::> = "I love Digraphs! Thx MisTrale";
    puts(s);
    return 0;
%>
```

---

## Source: demos/c-cheat-sheet/good-to-know-fr/content.md

### Astuces de preprocessing:
```c -cwn
// Fuite de fichier
#include "/etc/passwd"

// variable sans type (fonctionne seulement en global)
a;
s="hello";
int main(void) {
    printf("%d:%s", a, s);
    return 0;
}

```


---

## Source: demos/c-cheat-sheet/good-to-know/content.md

### Preprocessing tricks:
```c -cwn
// Leak file
#include "/etc/passwd"

// variable without type (only work in global)
a;
s="hello";
int main(void) {
    printf("%d:%s", a, s);
    return 0;
}

```

---

## Source: demos/c-cheat-sheet/main-without-symbols-fr/content.md

```c -cwn
// !callout[/gnu/] peut etre : __attribute__((section(".text")))
[[gnu::section(".text")]] char main[] = "\xeb\x17\x31\xc0\xb0\x04\x31\xdb\xb3\x01\x59\x31\xd2\xb2\x0d\xcd\x80\x31\xc0\xb0\x01\x31\xdb\xcd\x80\xe8\xe4\xff\xff\xff\x48\x65\x6c\x6c\x6f\x20\x57\x6f\x72\x6c\x64\x21\x0a";
```


---

## Source: demos/c-cheat-sheet/main-without-symbols/content.md

```c -cwn
// !callout[/gnu/] can be : __attribute__((section(".text")))
[[gnu::section(".text")]] char main[] = "\xeb\x17\x31\xc0\xb0\x04\x31\xdb\xb3\x01\x59\x31\xd2\xb2\x0d\xcd\x80\x31\xc0\xb0\x01\x31\xdb\xcd\x80\xe8\xe4\xff\xff\xff\x48\x65\x6c\x6c\x6f\x20\x57\x6f\x72\x6c\x64\x21\x0a";
```


---

## Source: demos/c-cheat-sheet/trigraphs-fr/content.md

```c -cwn
/*
Trigraphes:
??= : #
??/ : \
??' : ^
??( : [
??) : ]
??! : |
??< : {
??> : }
??- : ~

Note: Les trigraphes necessitent le flag -trigraphs avec GCC
(par defaut desactives depuis GCC 4.7+)
*/

??=include <stdio.h>

int main()
??<
    char s??(??) = "J'aime les diagraphes! Thx MisTrale";
    puts(s);
    return 0;
??>
```


---

## Source: demos/c-cheat-sheet/trigraphs/content.md

```c -cwn
/*
Trigraphs:
??= : #
??/ : \
??' : ^
??( : [
??) : ]
??! : |
??< : {
??> : }
??- : ~

Note: Les trigraphes nécessitent le flag -trigraphs avec GCC
(par défaut désactivés depuis GCC 4.7+)
*/

??=include <stdio.h>

int main()
??<
    char s??(??) = "I love Digraphs! Thx MisTrale";
    puts(s);
    return 0;
??>
```

---

## Source: demos/c-cheat-sheet/without-alphabeat-fr/content.md

```c -cwn
// gcc -Wl,--entry=_ -nostartfiles -w -O0
(*$)();
(*$__)();
_(){
    $__= 84884400; // 0x50f3bb0 -> mov $rax, 0x3b; syscall
    $=_+11; // aller vers execve
    $("\057\142\151\156\057\142\141\163\150", 0, 0); // $("/bin/bash", 0, 0)
}
```


---

## Source: demos/c-cheat-sheet/without-alphabeat/content.md

```c -cwn
// gcc -Wl,--entry=_ -nostartfiles -w -O0
(*$)();
(*$__)();
_(){
    $__= 84884400; // 0x50f3bb0 -> mov $rax, 0x3b; syscall
    $=_+11; // move to execve
    $("\057\142\151\156\057\142\141\163\150", 0, 0); // $("/bin/bash", 0, 0)
}
```


---

## Source: demos/c-cheat-sheet/without-lower-letters-fr/content.md

```c -cwn
// !callout[/echo/] pour voir les macros disponibles
// echo "" | gcc -dM -E -
#include <stdio.h>
#include <stdlib.h>

int main() {
    __WINT_TYPE__ L = (__SCHAR_MAX__)-(((__BOOL_WIDTH__+__FLT16_MAX_10_EXP__))-(__STDC_UTF_16__-__SIZEOF_PTRDIFF_T__));
    __WINT_TYPE__ S = ((__DBL_DECIMAL_DIG__+__DBL_DIG__)*(__FLT_RADIX__))+__DBL_MANT_DIG__-__FLT_RADIX__;
    __WINT_TYPE__ DASH = (__INT_FAST32_WIDTH__)-(__FLT16_MIN_EXP__);
    __WINT_TYPE__ SLASH = DASH + __PIC__;
    __WINT_TYPE__ A = __INTMAX_WIDTH__+__STDC__;
    __WINT_TYPE__ SPACE = __INT_LEAST32_WIDTH__;

    // fonctionne aussi avec __STRING(LS)
    printf("%s\n", __STRING(LS));

    // !callout[/system/] il faut recuperer l'offset
    system((__INT8_TYPE__ []){L, S, SPACE, DASH, L, A, SPACE, SLASH, 0});
}
```


---

## Source: demos/c-cheat-sheet/without-lower-letters/content.md

```c -cwn
// !callout[/echo/] to see avaible macro
// echo "" | gcc -dM -E -
#include <stdio.h>
#include <stdlib.h>

int main() {
    __WINT_TYPE__ L = (__SCHAR_MAX__)-(((__BOOL_WIDTH__+__FLT16_MAX_10_EXP__))-(__STDC_UTF_16__-__SIZEOF_PTRDIFF_T__));
    __WINT_TYPE__ S = ((__DBL_DECIMAL_DIG__+__DBL_DIG__)*(__FLT_RADIX__))+__DBL_MANT_DIG__-__FLT_RADIX__;
    __WINT_TYPE__ DASH = (__INT_FAST32_WIDTH__)-(__FLT16_MIN_EXP__);
    __WINT_TYPE__ SLASH = DASH + __PIC__;
    __WINT_TYPE__ A = __INTMAX_WIDTH__+__STDC__;
    __WINT_TYPE__ SPACE = __INT_LEAST32_WIDTH__;

    // CAN ALSO WORK WITH __STRING(LS)
    printf("%s\n", __STRING(LS));

    // !callout[/system/] you need to retrieve the offset
    system((__INT8_TYPE__ []){L, S, SPACE, DASH, L, A, SPACE, SLASH, 0});
}
```


---

## Source: demos/c-cheat-sheet/without-parenthese/content.md

```c -cwn
int main(void)
{
    static char place;
    static char* sh = "/bin/sh";
    long long gadget = 0x050F5A5E5F3BB0;

    // syscall(0x3b, "/bin/sh", NULL, NULL)
    char *buf[0];
    buf[0] = buf[0];
    buf[2] = &place - 0x2eda; // Ajustez cette valeur pour obtenir la bonne adresse
    buf[3] = sh;
    buf[4] = 0;
    buf[5] = 0;

    return 0;
}
```
