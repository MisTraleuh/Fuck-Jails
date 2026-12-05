```py -cwn
# `del` removes the name, not the object: a literal stays in the code object.
def test():
    a = "Hello world"
    aid = id(a)
    del a

    # !callout[/co_consts/] Works for every literal. A value built at runtime is not there.
    recovered = test.__code__.co_consts[1]
    print(recovered)                        # Hello world
    print("same_id", id(recovered) == aid)  # same_id True

test()
```
