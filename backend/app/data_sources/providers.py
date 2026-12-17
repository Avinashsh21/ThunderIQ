"""Provider registry. Real adapters are NOT implemented: access to IMD radar, MOSDAC/INSAT, and
lightning networks needs authorised credentials/agreements. Each reports honest status."""
import os

class Provider:
    name = "base"; env_key = ""; kind = ""
    def credentials_present(self): return bool(self.env_key and os.getenv(self.env_key))
    def fetch(self, *a, **k): raise NotImplementedError(f"{self.name} adapter not implemented")
    def status(self):
        reason = "adapter not implemented" if self.credentials_present() else f"{self.env_key} not set"
        return {"name": self.name, "kind": self.kind, "status": "DATA UNAVAILABLE", "reason": reason,
                "fallback": "SIMULATED demo adapter"}

def _p(n, k, e): return type(n, (Provider,), {"name": n, "kind": k, "env_key": e})()
REGISTRY = [_p("IMD Doppler radar", "radar", "IMD_RADAR_KEY"), _p("INSAT / MOSDAC satellite", "satellite", "MOSDAC_TOKEN"),
            _p("Lightning detection network", "lightning", "LIGHTNING_API_KEY"), _p("NWP model output", "nwp", "NWP_SOURCE")]
