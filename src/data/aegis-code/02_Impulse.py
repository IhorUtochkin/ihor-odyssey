        sim.ConfigureStopTime(stop * 10**9)
        sim.ExecuteSimulation()
        if stop == burn_s:
            sc = models[0]
            velocity = sc.dynManager.getStateObject(sc.hub.nameOfHubVelocity)
            r, v = logs[0].r_BN_N[-1], logs[0].v_BN_N[-1]
            impulse = dv * unit(np.cross(np.cross(r, v), r))
            velocity.setState((v + impulse).reshape(3, 1).tolist())
