    h = np.diff(t)[:, None]
    if len(t) < 2 or np.any(h <= 0):
        raise ValueError("Expected strictly increasing timestamps")
    a = p[:-1]
    b = v[:-1]*h
    c = 3*np.diff(p, axis=0) - 2*b - left[1:]*h
    d = -2*np.diff(p, axis=0) + b + left[1:]*h
