type Skill = { name: string; icon: string };
type Category = { title: string; icon: string; color: string; skills: Skill[] };

const categories: Category[] = [
  {
    title: "Administration systèmes",
    icon: "🖥️",
    color: "#64ffda",
    skills: [
      { name: "Linux Server", icon: "https://cdn.simpleicons.org/linux/FCC624" },
      { name: "Windows Server", icon: "https://cdn.simpleicons.org/windows/0078D4" },
      { name: "Administration serveur", icon: "https://cdn.simpleicons.org/gnubash/4EAA25" },
    ],
  },
  {
    title: "Réseau & sécurité",
    icon: "🛡️",
    color: "#f6a623",
    skills: [
      { name: "OPNsense", icon: "https://cdn.simpleicons.org/opnsense/D94F00" },
      { name: "TCP/IP", icon: "https://cdn.simpleicons.org/cisco/1BA0D7" },
      { name: "Firewall", icon: "https://cdn.simpleicons.org/paloaltonetworks/FA582D" },
      { name: "TLS / HTTPS", icon: "https://cdn.simpleicons.org/letsencrypt/003A70" },
      { name: "VPN & segmentation", icon: "https://cdn.simpleicons.org/openvpn/EA7E20" },
      { name: "Wireshark", icon: "https://cdn.simpleicons.org/wireshark/1679A7" },
      { name: "OWASP Top 10", icon: "https://cdn.simpleicons.org/owasp/F7DF1E" },
      { name: "Zero Trust", icon: "https://cdn.simpleicons.org/cloudflare/F48120" },
    ],
  },
  {
    title: "Automatisation & scripting",
    icon: "⚙️",
    color: "#0db7ed",
    skills: [
      { name: "Bash", icon: "https://cdn.simpleicons.org/gnubash/4EAA25" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "PowerShell", icon: "https://cdn.simpleicons.org/powershell/5391FE" },
    ],
  },
  {
    title: "Virtualisation & conteneurisation",
    icon: "📦",
    color: "#a78bfa",
    skills: [
      { name: "VMware", icon: "https://cdn.simpleicons.org/vmware/607078" },
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/0db7ed" },
    ],
  },
  {
    title: "Développement backend",
    icon: "💻",
    color: "#f85149",
    skills: [
      { name: "Rust", icon: "https://cdn.simpleicons.org/rust/ffffff" },
      { name: "Go", icon: "https://cdn.simpleicons.org/go/00ADD8" },
      { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
      { name: "APIs REST", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
    ],
  },
  {
    title: "Monitoring & observabilité",
    icon: "📊",
    color: "#e55f3a",
    skills: [
      { name: "Prometheus", icon: "https://cdn.simpleicons.org/prometheus/E6522C" },
      { name: "Grafana", icon: "https://cdn.simpleicons.org/grafana/F46800" },
      { name: "Logs structurés", icon: "https://cdn.simpleicons.org/elasticsearch/005571" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <span className="section-label">// 02. compétences</span>
        <h2 className="section-title">Compétences techniques</h2>
        <p className="section-sub">
          Mes compétences regroupées par domaine, avec un focus sur l'administration des systèmes,
          la sécurité réseau et l'automatisation.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {categories.map(category => (
            <div key={category.title} className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "1.5rem" }} aria-hidden="true">{category.icon}</span>
                <h3 style={{ color: category.color, fontSize: "1.1rem" }}>{category.title}</h3>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "1rem" }}>
                {category.skills.map(skill => (
                  <div key={skill.name} style={{
                    display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                    padding: ".85rem .5rem", borderRadius: "8px", background: "rgba(10,25,47,0.5)",
                    border: "1px solid rgba(100,255,218,0.06)",
                  }}>
                    <img
                      src={skill.icon}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      style={{ objectFit: "contain", marginBottom: ".6rem" }}
                      onError={event => { event.currentTarget.style.display = "none"; }}
                    />
                    <span style={{ color: "var(--text)", fontSize: ".82rem", fontWeight: 500 }}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
