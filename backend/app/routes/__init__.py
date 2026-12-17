from . import auth, observations, nowcast, alerts, system
def register_routes(app):
    for m in (auth, observations, nowcast, alerts, system): app.register_blueprint(m.bp)
