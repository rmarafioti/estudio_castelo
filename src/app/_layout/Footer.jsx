// The site footer, on every page: the 3D Web Dev credit, linked to its site, and the year.

export default function Footer() {
  // Evaluated when the static page is built, so it rolls over at the first deploy of a new year.
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>
        Site by{" "}
        <a
          href="https://3dwebdev.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          3D Web Dev
        </a>{" "}
        copyright {year}
      </p>
    </footer>
  );
}
