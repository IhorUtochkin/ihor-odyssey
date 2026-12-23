    def select(limit):
        feasible = [r for r in [hold, *rows] if r["minimum"] >= limit]
        return min(feasible, key=lambda r: (abs(r["dv"]), r["terminal"], -r["minimum"]),
                   default=hold)

    nominal, chosen = select(threshold), select(target)
