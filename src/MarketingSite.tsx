import { SiteEditorProvider, useSiteEditor } from "./content/SiteEditorContext";
import { EditorPanel } from "./site-editor/EditorPanel";
import { PANEL_WIDTH } from "./site-editor/panel";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Philosophy } from "./components/Philosophy";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import "./marketing-site.css";

export function MarketingSite() {
  return (
    <SiteEditorProvider>
      <MarketingSiteInner />
    </SiteEditorProvider>
  );
}

function MarketingSiteInner() {
  const { isOwner, isEditing } = useSiteEditor();

  return (
    <>
      <div
        id="juxtapose-site"
        style={{ marginRight: isEditing ? PANEL_WIDTH : 0 }}
        className="transition-[margin] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <Nav />
        <main>
          <Hero />
          <Philosophy />
          <Services />
          <About />
          <Gallery />
          <Testimonials />
          <Booking />
        </main>
        <Footer />
      </div>
      {isOwner && <EditorPanel />}
    </>
  );
}
