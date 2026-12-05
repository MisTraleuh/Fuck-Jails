```py -cwn
# `del` retire le nom, pas l'objet : un littéral reste dans le code object.
def test():
    a = "Hello world"
    aid = id(a)
    del a

    # !callout[/co_consts/] Marche pour tout littéral. Une valeur créée à l'exécution n'y est pas.
    recovered = test.__code__.co_consts[1]
    print(recovered)                        # Hello world
    print("same_id", id(recovered) == aid)  # same_id True

test()
```
