// frontend/components/Footer.js
export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto px-6 py-8 text-center text-sm text-muted-taupe">
        © {new Date().getFullYear()} Covered & Concealed — Modest fashion with elegance.
      </div>
    </footer>
  );
}
