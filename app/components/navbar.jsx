import { personalData } from "@/utils/data/personal-data";

export default function Navbar() {
  return <header className="site-header"><a href="/" className="site-logo" aria-label="Ramkrit home">ramkrit<span>.</span></a><nav className="site-navigation" aria-label="Main navigation"><a href="/#about">About</a><a href="/#projects">Domains</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a><a href="/#education">Education</a><a href="/#contact">Contact</a></nav><a className="nav-resume" href={personalData.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a></header>;
}
