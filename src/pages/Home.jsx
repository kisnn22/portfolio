import Contact from '../components/Contact';
import AboutExperience from '../crimson/AboutExperience';
import PortfolioUpgrade from '../components/PortfolioUpgrade';
import Skills from '../components/Skills';
import WhyHire from '../components/WhyHire';
const links=['about','skills','projects','education','experience','certifications','languages','contact'];
export default function Home(){return <><nav className="cr-section-nav" aria-label="Portfolio sections">{links.map(id=><a key={id} href={'#'+id}>{id}</a>)}</nav><main id="main-content"><AboutExperience/><Skills/><PortfolioUpgrade/><WhyHire/><Contact/></main><footer className="cr-footer">© 2026 Kishan Chauhan · <a href="#digital-identity">Back to top ↑</a></footer></>}