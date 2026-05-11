const VERSION = "1.0.0";
const LAST_UPDATED = "May 11, 2026";
const PACKAGES = [
  { name: "React", version: "19.2.5" },
  { name: "React DOM", version: "19.2.5" },
  { name: "Vite", version: "8.0.10" },
  { name: "TypeScript", version: "6.0.2" },
  { name: "Tailwind CSS", version: "4.3.0" },
  { name: "Axios", version: "1.16.0" },
  { name: "Formik", version: "2.4.9" },
  { name: "Yup", version: "1.7.1" },
];

function App() {
  return (
    <main className="boilerplate-page">
      <section className="boilerplate-shell">
        <p className="boilerplate-eyebrow">React Boilerplate</p>
        <h1 className="boilerplate-title">Version {VERSION}</h1>
        <p className="boilerplate-description">
          This is a simple boilerplate for small tasks. It only includes a few
          packages and is mainly intended for learning purposes, so getting
          started for assignments is easy.
        </p>
        <p className="boilerplate-meta">Last updated: {LAST_UPDATED}</p>
        <div className="boilerplate-packages">
          <p className="boilerplate-packages-title">Included packages</p>
          <ul className="boilerplate-packages-list">
            {PACKAGES.map((pkg) => (
              <li key={pkg.name} className="boilerplate-package-item">
                <span>{pkg.name}</span>
                <span>{pkg.version}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default App;
