import { NavLink, Outlet, Link } from "react-router-dom";
import { Zap } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Sim } from "../common/Badges";
const links = [["/", "Home"], ["/dashboard", "Command Center"], ["/nowcasting", "Nowcasting"], ["/lightning", "Lightning"], ["/alerts", "Alerts"], ["/portal", "Public Portal"], ["/safety", "Safety"], ["/about", "About"]];
export default function Layout() {
  const { email, logout, toasts } = useApp();
  return (<>
    <nav className="nav" aria-label="Main">
      <Link to="/" className="logo"><Zap size={20} color="#FFD54A" /><span style={{ color: "#fff" }}>Thunder<b style={{ color: "#FFD54A" }}>IQ</b></span></Link>
      {links.map(([to, t]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => "l" + (isActive ? " active" : "")}>{t}</NavLink>)}
      <div className="sp"><Sim />{email ? <><span className="muted">{email}</span><button className="btn ghost" onClick={logout}>Sign out</button></> : <Link to="/login" className="btn">Sign in</Link>}</div>
    </nav>
    <Outlet />
    <div className="toasts" role="status" aria-live="polite">{toasts.map(t => <div key={t.id} className="toast">{t.m}</div>)}</div>
  </>);
}
