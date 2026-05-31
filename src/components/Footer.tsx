export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-stroke">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <p className="font-mono text-xs text-fg-muted">
          &copy; {year} Zineddine Messaoudi
        </p>

        <nav aria-label="Liens sociaux">
          <ul className="flex items-center gap-5">
            <li>
              <a
                href="https://github.com/ZineddineMessaoudi"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-fg-muted transition-colors hover:text-accent"
                aria-label="GitHub (ouvre un nouvel onglet)"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/zineddine-messaoudi-8a51b62b6"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-fg-muted transition-colors hover:text-accent"
                aria-label="LinkedIn (ouvre un nouvel onglet)"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="mailto:contact.zmessaoudi@gmail.com"
                className="font-mono text-xs text-fg-muted transition-colors hover:text-accent"
              >
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
