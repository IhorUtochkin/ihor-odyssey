def test_stationary_maximum_is_not_a_pass():
    t = np.arange(3.)
    zero = np.zeros((3, 3))
    r, v = zero.copy(), zero.copy()
    r[:, 0] = 2-(t-1)**2
    v[:, 0] = -2*(t-1)
    events = encounters(Track("A", t, zero, zero), Track("B", t, r, v))
    assert [e["t"] for e in events] == [0, 2]
