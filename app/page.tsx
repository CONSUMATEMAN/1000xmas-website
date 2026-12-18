import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Gamepad2,
  Menu,
  Snowflake,
  Wallet,
  Copy,
  ShieldCheck,
} from "lucide-react";
import MarketDashboard from "./components/MarketDashboard";

const CONTRACT = "0x1f5972b9D1DFD1306680d67D05c86C97eC2DE4Dc";
const BUY_URL = `https://pancakeswap.finance/swap?outputCurrency=${CONTRACT}`;

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-nav">
        <a href="/" className="brand" aria-label="1000X Before Christmas home">
          <Image
            src="/images/1000xmas-logo.png"
            alt="1000XMAS logo"
            width={58}
            height={58}
            priority
            className="brand-logo"
          />
          <span className="brand-name">
            <strong>1000X</strong>
            <small>BEFORE CHRISTMAS</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#market">Market</a>
          <a href="#game">Christmas Run</a>
          <a href="#tokenomics">Tokenomics</a>
          <a href="#community">Community</a>
        </nav>

        <a href="/wallet" className="nav-wallet">
          <Wallet size={16} />
          <span>Connect Wallet</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-background">
          <Image
            src="/images/1000xmas-1.jpg"
            alt="Christmas winter artwork"
            fill
            priority
            sizes="100vw"
            className="hero-background-image"
          />
        </div>
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" />
            BNB SMART CHAIN · THE CHRISTMAS SEASON
          </div>

          <div className="hero-logo-wrap">
            <Image
              src="/images/1000xmas-logo.png"
              alt="1000X Before Christmas coin logo"
              width={190}
              height={190}
              priority
              className="hero-logo"
            />
          </div>

          <p className="hero-pretitle">THE SEASON OF POSSIBILITIES</p>

          <h1>
            1000X
            <span>BEFORE</span>
            CHRISTMAS
          </h1>

          <p className="hero-description">
            A Christmas-powered crypto experience built around community,
            competition and gaming. Step into the season and discover
            <strong> 1000X Potential.</strong>
          </p>

          <div className="hero-actions">
            <a href={BUY_URL} target="_blank" rel="noreferrer" className="button-primary">
              Buy $1000XMAS <ArrowUpRight size={17} />
            </a>
            <a href="#game" className="button-glass">
              Explore the experience <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-chain-note">
            <Snowflake size={15} />
            BUILT ON BNB SMART CHAIN
            <span>•</span>
            POWERED BY 1000X POTENTIAL
          </div>
        </div>

        <div className="hero-bottom-label">
          <span>THE COUNTDOWN TO POSSIBILITY</span>
          <span className="hero-bottom-line" />
          <span>$1000XMAS</span>
        </div>
      </section>

      <div className="ticker-strip" aria-label="Project highlights">
        <span>$1000XMAS</span>
        <i>✦</i>
        BNB SMART CHAIN
        <i>✦</i>
        1000X POTENTIAL
        <i>✦</i>
        CHRISTMAS GAMING
        <i>✦</i>
        THE SEASON STARTS HERE
      </div>

      <section className="intro-section">
        <div className="intro-image">
          <Image
            src="/images/1000xmas-2.jpg"
            alt="1000XMAS Christmas campaign artwork"
            fill
            sizes="(max-width: 800px) 100vw, 48vw"
          />
        </div>
        <div className="intro-copy">
          <div className="section-kicker">
            <Snowflake size={15} /> MORE THAN A TOKEN
          </div>
          <h2 className="section-heading">
            A SEASON.
            <span> A MOVEMENT.</span>
          </h2>
          <p className="section-copy">
            1000X Before Christmas brings a festive identity to the BNB
            Smart Chain. Explore the project, follow the market, connect
            with the community and get ready for the Christmas Run gaming
            experience.
          </p>
          <a href="#community" className="text-link">
            Join the community <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <MarketDashboard />

      <section className="game-section" id="game">
        <div className="game-art">
          <Image
            src="/images/1000xmas-3.jpg"
            alt="Christmas Run festive game artwork"
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <div className="game-art-shade" />
          <div className="game-art-caption">
            <span>THE FESTIVE ARCADE EXPERIENCE</span>
            <strong>CHRISTMAS RUN</strong>
          </div>
          <div className="game-coming-soon">COMING SOON</div>
        </div>

        <div className="game-copy">
          <div className="section-kicker">
            <Gamepad2 size={16} /> PLAY · COMPETE · CLIMB
          </div>
          <h2 className="section-heading">
            READY,
            <span> SET, RUN!</span>
          </h2>
          <p className="section-copy">
            Get ready for Christmas Run, the arcade experience planned
            for the 1000X Before Christmas ecosystem. Dodge obstacles,
            collect festive rewards and challenge yourself to climb
            the leaderboard.
          </p>
          <div className="game-features">
            <div><span>01</span> Arcade-style gameplay</div>
            <div><span>02</span> Score and leaderboard competition</div>
            <div><span>03</span> Festive rewards experience</div>
          </div>
          <span className="text-link game-status">
            The Christmas Run experience is in development
            <Snowflake size={16} />
          </span>
        </div>
      </section>

      <section className="tokenomics-section" id="tokenomics">
        <div className="tokenomics-inner">
          <div className="section-kicker">
            <ShieldCheck size={15} /> THE OFFICIAL TOKEN DETAILS
          </div>
          <h2 className="section-heading">
            SIMPLE. CLEAR.
            <span> 1000X.</span>
          </h2>
          <p className="tokenomics-intro">
            The essential numbers behind $1000XMAS on BNB Smart Chain.
          </p>

          <div className="stats-row">
            <div className="stat">
              <span className="stat-number">1B</span>
              <strong>1,000,000,000</strong>
              <small>TOTAL SUPPLY</small>
            </div>
            <div className="stat">
              <span className="stat-number">5%</span>
              <strong>5 Percent</strong>
              <small>TRANSACTION TAX</small>
            </div>
            <div className="stat">
              <span className="stat-number">4%</span>
              <strong>4 Percent</strong>
              <small>MAXIMUM WALLET</small>
            </div>
          </div>
        </div>
      </section>

      <section className="contract-section" id="community">
        <div className="contract-copy">
          <div className="section-kicker">VERIFY · CONNECT · PARTICIPATE</div>
          <h2 className="section-heading">
            YOUR NEXT
            <span> CHRISTMAS MOVE.</span>
          </h2>
          <p className="section-copy">
            Find the official $1000XMAS token, verify its contract and
            connect with the community through our official channels.
            Always check the contract address before trading.
          </p>
          <div className="contract-address">
            <span>OFFICIAL BNB SMART CHAIN CONTRACT</span>
            <code>{CONTRACT}</code>
          </div>
        </div>

        <div className="community-links">
          <a href={BUY_URL} target="_blank" rel="noreferrer" className="community-link community-buy">
            <span><strong>BUY $1000XMAS</strong><small>Trade on PancakeSwap</small></span>
            <ArrowUpRight size={20} />
          </a>
          <a href={`https://bscscan.com/token/${CONTRACT}`} target="_blank" rel="noreferrer" className="community-link">
            <span><strong>VIEW CONTRACT</strong><small>Explore on BscScan</small></span>
            <ExternalLink size={19} />
          </a>
          <a href="https://t.me/XMax1000X" target="_blank" rel="noreferrer" className="community-link">
            <span><strong>JOIN TELEGRAM</strong><small>Meet the community</small></span>
            <ArrowUpRight size={19} />
          </a>
          <a href="https://x.com/1000XMASBSC" target="_blank" rel="noreferrer" className="community-link">
            <span><strong>FOLLOW ON X</strong><small>Follow project updates</small></span>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a href="/" className="footer-brand">
          <Image
            src="/images/1000xmas-logo.png"
            alt="1000XMAS"
            width={46}
            height={46}
          />
          <span>1000X BEFORE CHRISTMAS</span>
        </a>
        <p>1000X Potential. Powered by BNB Smart Chain.</p>
        <div className="footer-links">
          <a href="https://x.com/1000XMASBSC" target="_blank" rel="noreferrer">X</a>
          <a href="https://t.me/XMax1000X" target="_blank" rel="noreferrer">Telegram</a>
          <a href={`https://www.geckoterminal.com/bsc/tokens/${CONTRACT}`} target="_blank" rel="noreferrer">GeckoTerminal</a>
          <a href="/wallet">Wallet</a>
        </div>
        <small>© 2026 1000X Before Christmas. All rights reserved.</small>
      </footer>
    </main>
  );
}

