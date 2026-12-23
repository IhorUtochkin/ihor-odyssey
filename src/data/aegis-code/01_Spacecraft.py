        sc = spacecraft.Spacecraft()
        sc.ModelTag = name
        sc.hub.mHub = float(mass) if not models else 250.
        sc.hub.r_CN_NInit = r
        sc.hub.v_CN_NInit = v
        gravity.addBodiesTo(sc)
        sim.AddModelToTask("orbit", sc, 10)
        recorder = sc.scStateOutMsg.recorder()
        sim.AddModelToTask("orbit", recorder, 1)
