```py -cwn
import ctypes

# Valeur créée à l'exécution : après `del` l'objet est vraiment libéré.
a = open("/dev/urandom", "rb").read(16).hex()
aid = id(a)
del a

# pymalloc n'écrase que les 8 premiers octets (ob_refcnt) d'un bloc libéré.
# str ASCII compacte en 3.10 : longueur à +16, caractères à +48.
print(ctypes.string_at(aid + 48, 32).decode())
```
