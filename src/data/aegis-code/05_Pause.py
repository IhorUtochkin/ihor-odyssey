        self.send(kind, compute_ms=self.elapsed(), **payload)
        command = self.receive(("next", "pause"))
        if command["cmd"] == "pause":
            self.send("paused")
            self.receive(("resume",))
