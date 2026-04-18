import IkopeaLogo from '../assets/Ikopea_Logo.svg';

const Header = ({ title = "Welcome to Ikopea", subtitle = "What are you looking for" }) => {
  return (
    <section id="header">
      <div className="hero">
        <img src={IkopeaLogo} className="base" width="170" height="179" alt="Ikopea logo" />
      </div>
      <div>
        <h1>{title}</h1>
        <p>
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default Header;
