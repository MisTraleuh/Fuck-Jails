```py -cwn
import ctypes

# Value built at runtime: after `del` the object is really freed.
a = open("/dev/urandom", "rb").read(16).hex()
aid = id(a)
del a

# pymalloc only overwrites the first 8 bytes (ob_refcnt) of a freed block.
# Compact ASCII str on 3.10: length at +16, characters at +48.
print(ctypes.string_at(aid + 48, 32).decode())
```
