import IkopeaLogo from '../assets/Ikopea_Logo.svg';

const Header = () => {
  return (
    <header id="header">
      <div className="logo">
        <a href="/">
          <img src={IkopeaLogo} alt="Ikopea logo" width="100" height="50" />
        </a>
      </div>
      <nav>
        <ul>
            <li><a href="/products">Products</a></li>
            <li><a href="/rooms">Rooms</a></li>
            <li><a href="/deals">Deals</a></li>
            <li><a href="/trends-design">Trends & Design</a></li>
            <li><a href="/service">Service</a></li>
        </ul>
      </nav>
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <div className="actions">
        <button className="login">Login</button>
        <button className="heart">❤️</button>
        <button className="basket">🛒</button>
      </div>
    </header>
  );
};

export default Header;
