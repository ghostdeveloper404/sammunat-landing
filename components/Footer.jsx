export default function Footer() {
  return (
    <footer data-scroll-section className="px-6 py-8 border-t">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} Sammunat. All rights reserved.</p>

        <div className="flex gap-4 mt-4 md:mt-0">
          <a
            href="https://www.linkedin.com/company/sammunat/"
            target="_blank"
            className="hover:text-blue-600"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/sammunat_llc"
            target="_blank"
            className="hover:text-blue-600"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
