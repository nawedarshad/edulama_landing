import { ArrowRight } from 'lucide-react';

interface NavbarProps {
  onReserveClick: (source: string) => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="brand" aria-label="EduLama Home">
          <div className="brand-mark">EL</div>
          <div className="brand-text">
            <span className="brand-name">EDULAMA</span>
            <span className="brand-sub">LIVE ONLINE WORKSHOP</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Page sections">
          <a href="#research">Research</a>
          <a href="#opportunity">Opportunities</a>
          <a href="#tools">Tools</a>
          <a href="#curriculum">Syllabus</a>
          <a href="#faq">FAQs</a>
        </nav>

        <button
          type="button"
          className="btn-primary nav-cta"
          onClick={() => onReserveClick('navbar')}
        >
          Reserve Seat · ₹9
          <ArrowRight size={15} />
        </button>
      </div>
    </header>
  );
}
