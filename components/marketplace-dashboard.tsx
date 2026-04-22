"use client";

import { useState } from "react";
import type { ReactNode, SVGProps } from "react";

type ClickableProps = {
  children: ReactNode;
  className?: string;
  onClick: () => void;
};

type SectionCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function IconBase({ size = 20, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const Shield = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <path d="M12 3l7 3v5c0 4.6-2.8 8.9-7 10-4.2-1.1-7-5.4-7-10V6l7-3z" />
    <path d="M12 7v10" />
    <path d="M8.5 10.5h7" />
  </IconBase>
);

const Layers3 = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <rect x="3" y="4" width="7" height="7" rx="1.5" />
    <rect x="14" y="4" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </IconBase>
);

const ArrowUpRight = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </IconBase>
);

const Clock3 = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 8v5l3 2" />
    <path d="M4 4 2.5 2.5" />
  </IconBase>
);

const BarChart3 = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <path d="M5 20V10" />
    <path d="M12 20V5" />
    <path d="M19 20v-7" />
  </IconBase>
);

const UserCircle2 = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <circle cx="12" cy="8" r="3.25" />
    <path d="M5 19c1.8-3 4.2-4.5 7-4.5S17.2 16 19 19" />
    <circle cx="12" cy="12" r="9" />
  </IconBase>
);

const Settings = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M19 12a7 7 0 0 0-.08-1l2.03-1.58-2-3.46-2.46.84a7.4 7.4 0 0 0-1.73-1L14.4 3h-4.8l-.36 2.8a7.4 7.4 0 0 0-1.73 1l-2.46-.84-2 3.46L5.08 11A7 7 0 0 0 5 12c0 .34.03.67.08 1l-2.03 1.58 2 3.46 2.46-.84c.54.42 1.12.76 1.73 1L9.6 21h4.8l.36-2.8c.61-.24 1.19-.58 1.73-1l2.46.84 2-3.46L18.92 13c.05-.33.08-.66.08-1Z" />
  </IconBase>
);

const Menu = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </IconBase>
);

const Search = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </IconBase>
);

const Wallet = ({ size, ...props }: IconProps) => (
  <IconBase size={size} {...props}>
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v1H8a2 2 0 0 0 0 4h12v3a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 15.5z" />
    <path d="M20 9H8a2 2 0 0 0 0 4h12z" />
    <circle cx="16.5" cy="11" r="0.9" fill="currentColor" stroke="none" />
  </IconBase>
);

const sideNavItems = [
  { label: "Dashboard", icon: Layers3, active: true },
  { label: "Markets", icon: ArrowUpRight },
  { label: "Transactions", icon: Clock3 },
  { label: "Analytics", icon: BarChart3 },
  { label: "Profile", icon: UserCircle2 },
  { label: "Settings", icon: Settings },
];

const topNavItems = ["Dashboard", "Markets", "Orders", "Assets", "Analytics", "Support"];

const statCards = [
  {
    title: "Total Capacity",
    value: "10M ETH L2",
    glow: "cyan",
    footer: "Layer 2 capacity exchange",
  },
  {
    title: "Sold Capacity",
    value: "8M ETH L2",
    glow: "cyan",
    footer: "+1.2% 24h",
  },
  {
    title: "Remaining Capacity",
    value: "2M ETH L2",
    glow: "pink",
    footer: "(-4.5% 24h)",
  },
  {
    title: "Active Buyers",
    value: "14,352",
    glow: "cyan",
    footer: "(+322 24h)",
  },
];

const orderBookRows = [
  ["0.00185", "12,450"],
  ["0.00185", "12,450"],
  ["0.00185", "12,450"],
  ["0.00185", "12,450"],
  ["0.00185", "12,450"],
  ["0.00180", "12,450"],
  ["0.00180", "12,450"],
  ["0.00180", "12,450"],
];

const trades = [
  ["0.00184", "500", "0.92 ETH"],
  ["0.00183", "810", "1.49 ETH"],
  ["0.00182", "320", "0.58 ETH"],
  ["0.00181", "730", "1.31 ETH"],
];

function Clickable({ children, className, onClick }: ClickableProps) {
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

function SectionCard({ title, children, className }: SectionCardProps) {
  return (
    <section className={`panel ${className ?? ""}`}>
      <div className="panel-header">
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TinySparkline({ glow = "cyan" }: { glow?: "cyan" | "pink" }) {
  const stroke = glow === "pink" ? "#ff5dc8" : "#66f5ef";

  return (
    <svg viewBox="0 0 120 44" className="tiny-sparkline" aria-hidden="true">
      <path
        d="M2 34 C10 30, 14 22, 20 24 S34 38, 42 30 S58 8, 64 14 S72 30, 78 24 S94 10, 100 18 S110 12, 118 4"
        fill="none"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MainChart() {
  return (
    <svg viewBox="0 0 680 230" className="history-chart" aria-hidden="true">
      <defs>
        <linearGradient id="history-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#53f4e1" />
          <stop offset="100%" stopColor="#67cfff" />
        </linearGradient>
        <linearGradient id="history-pink" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff5bc9" />
          <stop offset="100%" stopColor="#ff88e7" />
        </linearGradient>
      </defs>
      <g className="chart-grid">
        {["35", "75", "115", "155", "195"].map((y) => (
          <line key={y} x1="24" y1={y} x2="660" y2={y} />
        ))}
        {["96", "176", "256", "336", "416", "496", "576"].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="195" />
        ))}
      </g>
      <path
        d="M24 155 C60 138, 78 120, 110 126 S154 92, 176 110 S224 186, 256 160 S304 166, 336 100 S390 98, 416 145 S470 118, 496 122 S536 74, 576 116 S624 92, 660 82"
        fill="none"
        stroke="url(#history-cyan)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M24 166 C60 130, 86 124, 110 154 S154 102, 176 108 S224 130, 256 134 S304 122, 336 124 S390 154, 416 136 S470 112, 496 86 S536 146, 576 110 S624 118, 660 94"
        fill="none"
        stroke="url(#history-pink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CircularCapacity() {
  return (
    <div className="capacity-ring">
      <div className="capacity-ring__halo" />
      <svg viewBox="0 0 300 300" className="capacity-ring__svg" aria-hidden="true">
        <defs>
          <linearGradient id="ring-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8cffff" />
            <stop offset="100%" stopColor="#00e5ff" />
          </linearGradient>
          <linearGradient id="ring-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7a1ff" />
            <stop offset="100%" stopColor="#ff4dca" />
          </linearGradient>
        </defs>
        <circle cx="150" cy="150" r="106" className="capacity-ring__track" />
        <circle
          cx="150"
          cy="150"
          r="106"
          className="capacity-ring__segment capacity-ring__segment--cyan"
          pathLength="100"
          strokeDasharray="80 20"
        />
        <circle
          cx="150"
          cy="150"
          r="106"
          className="capacity-ring__segment capacity-ring__segment--pink"
          pathLength="100"
          strokeDasharray="20 80"
          strokeDashoffset="-81"
        />
      </svg>
      <div className="capacity-ring__content">
        <span>NETWORK CAPACITY:</span>
        <strong>10,000,000 ETH L2</strong>
        <p>Sold: 8.0M / Rem: 2.0M</p>
      </div>
    </div>
  );
}

export function MarketplaceDashboard() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [showError, setShowError] = useState(false);

  const openLoginDialog = () => {
    setIsLoginOpen(true);
    setShowError(false);
  };

  const closeLoginDialog = () => {
    setIsLoginOpen(false);
    setShowError(false);
  };

  const handleLoginClick = () => {
    setShowError(true);
  };

  return (
    <>
      <main className="dashboard-shell">
        <div className="dashboard-bg dashboard-bg--one" />
        <div className="dashboard-bg dashboard-bg--two" />

        <aside className="dashboard-sidebar panel">
          <Clickable className="brand" onClick={openLoginDialog}>
            <div className="brand-mark">
              <Shield size={36} />
            </div>
            <div>
              <p className="brand-title">ETH L2</p>
              <p className="brand-subtitle">MARKETPLACE</p>
            </div>
          </Clickable>

          <nav className="sidebar-nav">
            {sideNavItems.map(({ label, icon: Icon, active }) => (
              <Clickable
                key={label}
                className={`sidebar-link ${active ? "is-active" : ""}`}
                onClick={openLoginDialog}
              >
                <Icon size={19} />
                <span>{label}</span>
              </Clickable>
            ))}
          </nav>
        </aside>

        <div className="dashboard-main">
          <header className="dashboard-topbar">
            <Clickable className="menu-button panel" onClick={openLoginDialog}>
              <Menu size={18} />
            </Clickable>

            <div className="topbar-nav panel">
              {topNavItems.map((item, index) => (
                <Clickable
                  key={item}
                  className={`topbar-link ${index === 0 ? "is-active" : ""}`}
                  onClick={openLoginDialog}
                >
                  {item}
                </Clickable>
              ))}
            </div>

            <Clickable className="wallet-pill panel" onClick={openLoginDialog}>
              <span className="wallet-badge">
                <Wallet size={17} />
              </span>
              <span>ETH Wallet Address</span>
            </Clickable>

            <Clickable className="network-pill panel" onClick={openLoginDialog}>
              Network: Optimism | Block: 12,345,678 | Gas: 15 Gwei
            </Clickable>
          </header>

          <div className="dashboard-grid">
            <SectionCard title="" className="hero-card">
              <div className="hero-card__header">
                <div>
                  <span className="hero-stat hero-stat--cyan">80%</span>
                  <p>CAPACITY SOLD</p>
                  <strong>8,000,000 ETH L2</strong>
                </div>
                <div className="hero-card__spacer" />
                <div className="hero-card__metric">
                  <span className="hero-stat hero-stat--pink">20%</span>
                  <p>REMAINING</p>
                  <strong>2,000,000 ETH L2</strong>
                </div>
              </div>

              <Clickable className="hero-ring-button" onClick={openLoginDialog}>
                <CircularCapacity />
              </Clickable>
            </SectionCard>

            <div className="stats-column">
              {statCards.map((card) => (
                <Clickable
                  key={card.title}
                  className={`stat-card stat-card--${card.glow} panel`}
                  onClick={openLoginDialog}
                >
                  <div>
                    <p>{card.title}</p>
                    <strong>{card.value}</strong>
                    <span>{card.footer}</span>
                  </div>
                  <TinySparkline glow={card.glow as "cyan" | "pink"} />
                </Clickable>
              ))}
            </div>

            <SectionCard title="BUY NETWORK CAPACITY" className="trade-card">
              <div className="trade-tabs">
                {["Limit", "Lever", "Monthly"].map((tab, index) => (
                  <Clickable
                    key={tab}
                    className={`trade-tab ${index === 0 ? "is-active" : ""}`}
                    onClick={openLoginDialog}
                  >
                    {tab}
                  </Clickable>
                ))}
              </div>

              <div className="trade-book">
                <div className="trade-book__header">
                  <Clickable className="trade-book__heading" onClick={openLoginDialog}>
                    Open Orders
                  </Clickable>
                  <Clickable className="trade-book__heading trade-book__heading--muted" onClick={openLoginDialog}>
                    Order Book
                  </Clickable>
                </div>

                <div className="trade-book__labels">
                  <span>Price/ETH L2</span>
                  <span>Amount/ETH L2</span>
                </div>

                <div className="book-chart">
                  <div className="book-chart__area" />
                  <div className="book-chart__line" />
                  <div className="book-chart__price">0.00185 ETH/L2</div>
                </div>

                <div className="book-rows">
                  {orderBookRows.map(([price, amount], index) => (
                    <Clickable key={`${price}-${index}`} className="book-row" onClick={openLoginDialog}>
                      <span>{price}</span>
                      <span>{amount}</span>
                    </Clickable>
                  ))}
                </div>
              </div>

              <div className="trade-form">
                {[
                  ["Price", "0.00184 / L2"],
                  ["Amount", "500"],
                  ["Total", "0.92 ETH"],
                ].map(([label, value]) => (
                  <Clickable key={label} className="trade-input" onClick={openLoginDialog}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </Clickable>
                ))}
              </div>

              <div className="slider-marks">
                {["25%", "50%", "75%", "100%"].map((mark) => (
                  <Clickable key={mark} className="slider-mark" onClick={openLoginDialog}>
                    {mark}
                  </Clickable>
                ))}
              </div>

              <Clickable className="buy-button" onClick={openLoginDialog}>
                BUY CAPACITY
              </Clickable>
            </SectionCard>

            <SectionCard title="Capacity Utilization (7 Days)" className="chart-card">
              <div className="chart-toolbar">
                <Clickable className="chart-filter" onClick={openLoginDialog}>
                  Time
                </Clickable>
                <Clickable className="chart-filter" onClick={openLoginDialog}>
                  Utilization %
                </Clickable>
              </div>
              <Clickable className="chart-frame" onClick={openLoginDialog}>
                <MainChart />
                <div className="chart-labels">
                  <span>Mon 19</span>
                  <span>Tue 22</span>
                  <span>Tue 23</span>
                  <span>Wed 28</span>
                  <span>Thu 07</span>
                  <span>Fri 02</span>
                  <span>Sat 03</span>
                </div>
              </Clickable>
            </SectionCard>

            <SectionCard title="Recent Capacity Trades" className="recent-card">
              <div className="recent-header">
                <span>Price/ETH L2</span>
                <span>Amount</span>
                <span>Total/ETH</span>
              </div>
              <div className="recent-list">
                {trades.map(([price, amount, total]) => (
                  <Clickable key={`${price}-${amount}`} className="recent-row" onClick={openLoginDialog}>
                    <span>{price}</span>
                    <span>{amount}</span>
                    <span>{total}</span>
                  </Clickable>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      </main>

      {isLoginOpen ? (
        <div className="dialog-backdrop" role="presentation" onClick={closeLoginDialog}>
          <div
            className="dialog-card panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dialog-icon">
              <Search size={22} />
            </div>
            <h2 id="login-title">وارد حساب خود شوید</h2>
            <p>برای استفاده از این بخش ابتدا باید وارد حساب کاربری خود شوید.</p>

            <div className="dialog-actions">
              <button type="button" className="dialog-login" onClick={handleLoginClick}>
                لاگین
              </button>
              <button type="button" className="dialog-cancel" onClick={closeLoginDialog}>
                بستن
              </button>
            </div>

            {showError ? <div className="dialog-error">خطایی رخ داده است</div> : null}
          </div>
        </div>
      ) : null}

      <style jsx global>{`
        html {
          background:
            radial-gradient(circle at 12% 10%, rgba(70, 255, 238, 0.14), transparent 17%),
            radial-gradient(circle at 68% 38%, rgba(255, 93, 206, 0.09), transparent 18%),
            linear-gradient(180deg, #11191f 0%, #0a1016 100%);
        }

        body {
          margin: 0;
          min-height: 100vh;
          background:
            radial-gradient(circle at top, rgba(255, 255, 255, 0.06), transparent 28%),
            linear-gradient(180deg, #151d22 0%, #0a1116 100%);
          color: #f2f7fb;
          font-family: var(--font-body), sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        button {
          font: inherit;
          cursor: pointer;
        }

        .dashboard-shell {
          position: relative;
          display: grid;
          grid-template-columns: 228px minmax(0, 1fr);
          gap: 20px;
          min-height: 100vh;
          max-width: 1500px;
          margin: 0 auto;
          padding: 14px;
          overflow: hidden;
        }

        .dashboard-shell::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(rgba(255, 255, 255, 0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
          background-size: 140px 140px;
          opacity: 0.12;
        }

        .dashboard-shell::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(circle at 20% 20%, rgba(130, 252, 247, 0.08), transparent 18%),
            radial-gradient(circle at 65% 35%, rgba(255, 99, 213, 0.07), transparent 14%);
          filter: blur(14px);
        }

        .dashboard-bg {
          position: absolute;
          border-radius: 999px;
          pointer-events: none;
          filter: blur(70px);
          opacity: 0.4;
        }

        .dashboard-bg--one {
          top: 84px;
          left: 270px;
          width: 220px;
          height: 220px;
          background: rgba(88, 255, 241, 0.16);
        }

        .dashboard-bg--two {
          right: 250px;
          bottom: 180px;
          width: 180px;
          height: 180px;
          background: rgba(255, 92, 212, 0.12);
        }

        .panel {
          position: relative;
          border: 1px solid rgba(151, 202, 219, 0.18);
          border-radius: 22px;
          background:
            linear-gradient(180deg, rgba(36, 47, 57, 0.72), rgba(19, 27, 34, 0.88)),
            rgba(16, 22, 28, 0.84);
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.035),
            0 14px 30px rgba(0, 0, 0, 0.33);
          backdrop-filter: blur(18px);
        }

        .panel::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          box-shadow: inset 0 0 35px rgba(255, 255, 255, 0.02);
        }

        .panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .panel-header h2 {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: 1rem;
          letter-spacing: 0.03em;
          color: #ffd9ab;
        }

        .dashboard-sidebar {
          display: flex;
          flex-direction: column;
          gap: 30px;
          padding: 26px 18px;
          border-radius: 18px;
          background:
            linear-gradient(180deg, rgba(99, 112, 103, 0.18), rgba(41, 49, 44, 0.22)),
            linear-gradient(180deg, rgba(55, 63, 56, 0.68), rgba(26, 33, 31, 0.86));
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 14px;
          border: 0;
          background: transparent;
          color: inherit;
          text-align: left;
          padding: 0;
        }

        .brand-mark {
          display: grid;
          place-items: center;
          width: 56px;
          height: 56px;
          color: #73ffee;
          border-radius: 16px;
          background: radial-gradient(circle, rgba(108, 255, 243, 0.16), rgba(108, 255, 243, 0.02));
          box-shadow: 0 0 26px rgba(72, 249, 237, 0.2);
        }

        .brand-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: 2rem;
          font-weight: 700;
          line-height: 1;
          color: #67fff3;
          text-shadow: 0 0 18px rgba(103, 255, 243, 0.18);
        }

        .brand-subtitle {
          margin: 2px 0 0;
          font-family: var(--font-display), sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          color: #f0fff8;
        }

        .sidebar-nav {
          display: grid;
          gap: 12px;
          margin-top: 6px;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 14px;
          min-height: 46px;
          padding: 10px 12px;
          border: 0;
          border-radius: 14px;
          background: transparent;
          color: rgba(235, 238, 242, 0.92);
          font-size: 1.04rem;
          font-weight: 600;
          text-align: left;
          transition: 160ms ease;
        }

        .sidebar-link:hover,
        .sidebar-link.is-active {
          color: #72fff0;
          background: linear-gradient(90deg, rgba(88, 255, 239, 0.12), rgba(88, 255, 239, 0.01));
          text-shadow: 0 0 14px rgba(99, 255, 242, 0.24);
        }

        .dashboard-main {
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }

        .dashboard-topbar {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) auto auto;
          gap: 14px;
          align-items: center;
        }

        .menu-button {
          display: none;
        }

        .topbar-nav,
        .wallet-pill,
        .network-pill {
          min-height: 58px;
        }

        .topbar-nav {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border-radius: 18px;
        }

        .topbar-link {
          border: 0;
          background: transparent;
          color: #f2d5c3;
          padding: 12px 18px;
          border-radius: 14px;
          font-family: var(--font-display), sans-serif;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .topbar-link.is-active {
          color: #65fff3;
          box-shadow: inset 0 -3px 0 #65fff3, 0 12px 18px rgba(101, 255, 243, 0.06);
        }

        .wallet-pill,
        .network-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 0;
          padding: 0 16px;
          white-space: nowrap;
          color: #f7e4d4;
        }

        .wallet-pill {
          border-radius: 18px;
        }

        .network-pill {
          color: #c8d7ca;
          font-size: 0.95rem;
        }

        .wallet-badge {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          color: #fff5fb;
          background: radial-gradient(circle at 30% 30%, rgba(255, 146, 209, 0.9), rgba(88, 248, 241, 0.35));
          box-shadow: 0 0 18px rgba(121, 252, 245, 0.26);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(220px, 0.6fr) minmax(320px, 0.82fr);
          gap: 16px;
          align-items: start;
        }

        .hero-card,
        .chart-card {
          grid-column: 1 / 2;
        }

        .trade-card {
          grid-column: 3 / 4;
          grid-row: 1 / span 2;
        }

        .recent-card {
          grid-column: 3 / 4;
        }

        .hero-card {
          min-height: 490px;
          padding: 22px 24px 18px;
        }

        .hero-card__header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: start;
        }

        .hero-card__header p,
        .hero-card__header strong {
          margin: 0;
        }

        .hero-card__metric {
          text-align: right;
        }

        .hero-stat {
          display: block;
          font-family: var(--font-display), sans-serif;
          font-size: 4rem;
          line-height: 0.95;
          text-shadow: 0 0 24px currentColor;
          margin-bottom: 6px;
        }

        .hero-stat--cyan {
          color: #5effed;
        }

        .hero-stat--pink {
          color: #ff66d8;
        }

        .hero-card__header p {
          color: #f5ead8;
          font-size: 1.1rem;
          font-weight: 700;
        }

        .hero-card__header strong {
          color: #fff4e8;
          font-size: 1.25rem;
          font-weight: 700;
        }

        .hero-ring-button {
          width: 100%;
          margin-top: -8px;
          border: 0;
          background: transparent;
          padding: 0;
        }

        .capacity-ring {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 385px;
        }

        .capacity-ring__halo {
          position: absolute;
          inset: 11% 16%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(43, 239, 255, 0.16), transparent 62%);
          filter: blur(18px);
        }

        .capacity-ring__svg {
          width: min(100%, 430px);
          filter: drop-shadow(0 0 28px rgba(74, 252, 241, 0.18));
        }

        .capacity-ring__track,
        .capacity-ring__segment {
          fill: none;
          stroke-width: 22;
          transform: rotate(-90deg);
          transform-origin: center;
          stroke-linecap: round;
        }

        .capacity-ring__track {
          stroke: rgba(151, 192, 205, 0.1);
        }

        .capacity-ring__segment--cyan {
          stroke: url(#ring-cyan);
          filter: drop-shadow(0 0 16px rgba(81, 255, 238, 0.65));
        }

        .capacity-ring__segment--pink {
          stroke: url(#ring-pink);
          filter: drop-shadow(0 0 16px rgba(255, 102, 216, 0.6));
        }

        .capacity-ring__content {
          position: absolute;
          max-width: 240px;
          text-align: center;
        }

        .capacity-ring__content span {
          display: block;
          margin-bottom: 8px;
          color: #ffe8d6;
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.03em;
        }

        .capacity-ring__content strong {
          display: block;
          color: #fff2e3;
          font-family: var(--font-display), sans-serif;
          font-size: 2.05rem;
          line-height: 1.25;
        }

        .capacity-ring__content p {
          margin: 8px 0 0;
          color: #ddc7ba;
          font-size: 1.02rem;
          font-weight: 600;
        }

        .stats-column {
          display: grid;
          gap: 14px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 102px;
          padding: 16px 18px;
          text-align: left;
          border-radius: 18px;
          border: 1px solid rgba(145, 205, 229, 0.16);
        }

        .stat-card--cyan {
          box-shadow:
            inset 0 0 0 1px rgba(99, 255, 242, 0.22),
            0 0 22px rgba(99, 255, 242, 0.08);
        }

        .stat-card--pink {
          box-shadow:
            inset 0 0 0 1px rgba(255, 99, 213, 0.24),
            0 0 22px rgba(255, 99, 213, 0.09);
        }

        .stat-card p {
          margin: 0;
          color: #ffe7d4;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .stat-card strong {
          display: block;
          margin: 6px 0;
          color: #fff3e6;
          font-family: var(--font-display), sans-serif;
          font-size: 1.9rem;
          line-height: 1;
        }

        .stat-card span {
          color: #95f2bc;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .tiny-sparkline {
          width: 88px;
          height: 42px;
          flex: 0 0 auto;
        }

        .trade-card,
        .chart-card,
        .recent-card {
          padding: 18px;
        }

        .trade-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-bottom: 14px;
        }

        .trade-tab {
          min-height: 38px;
          border: 0;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.045);
          color: #d8c1ad;
          font-size: 0.95rem;
          font-weight: 700;
        }

        .trade-tab.is-active {
          background: rgba(255, 247, 235, 0.14);
          color: #fff4e7;
        }

        .trade-book {
          display: grid;
          gap: 12px;
        }

        .trade-book__header {
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }

        .trade-book__heading {
          border: 0;
          background: transparent;
          padding: 0;
          color: #ffe9d8;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .trade-book__heading--muted {
          color: #c4a295;
        }

        .trade-book__labels {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          color: #efdec9;
          font-size: 0.84rem;
          font-weight: 700;
        }

        .book-chart {
          position: relative;
          min-height: 214px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(150, 209, 225, 0.14);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.025), rgba(255, 255, 255, 0)),
            linear-gradient(180deg, rgba(106, 244, 231, 0.08), rgba(106, 244, 231, 0.01));
        }

        .book-chart__area {
          position: absolute;
          inset: 42% 8% 12% 8%;
          background: linear-gradient(180deg, rgba(112, 255, 230, 0.28), rgba(112, 255, 230, 0.08));
          clip-path: polygon(0% 88%, 42% 88%, 42% 84%, 58% 84%, 58% 42%, 70% 34%, 70% 5%, 100% 5%, 100% 100%, 0% 100%);
        }

        .book-chart__line {
          position: absolute;
          inset: 18% 8% 26% 8%;
          background: linear-gradient(180deg, rgba(255, 104, 212, 0.25), rgba(255, 104, 212, 0));
          clip-path: polygon(56% 100%, 56% 42%, 69% 42%, 69% 4%, 72% 0%, 72% 42%, 100% 42%, 100% 100%);
        }

        .book-chart__price {
          position: absolute;
          right: 14px;
          top: 104px;
          color: #89ffe4;
          font-family: var(--font-display), sans-serif;
          font-size: 1.28rem;
        }

        .book-rows {
          display: grid;
          gap: 4px;
        }

        .book-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          padding: 1px 0;
          border: 0;
          background: transparent;
          color: #dfd0bf;
          font-size: 0.95rem;
          text-align: left;
        }

        .trade-form {
          display: grid;
          gap: 10px;
          margin-top: 18px;
        }

        .trade-input {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 48px;
          padding: 0 14px;
          border: 1px solid rgba(148, 203, 221, 0.12);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.035);
        }

        .trade-input span {
          color: #ffe9d6;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .trade-input strong {
          color: #fff2e2;
          font-size: 1.05rem;
          font-weight: 700;
        }

        .slider-marks {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin: 14px 0 18px;
        }

        .slider-mark {
          position: relative;
          padding-top: 16px;
          border: 0;
          background: transparent;
          color: #d5c0b3;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .slider-mark::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 8px;
          border-radius: 999px;
          background: linear-gradient(90deg, rgba(69, 244, 119, 0.95), rgba(255, 255, 255, 0.09));
        }

        .buy-button {
          width: 100%;
          min-height: 58px;
          border: 0;
          border-radius: 15px;
          background: linear-gradient(180deg, #37f271, #20d85e);
          color: #073219;
          font-family: var(--font-display), sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          box-shadow: 0 0 24px rgba(60, 239, 113, 0.24);
        }

        .chart-card {
          min-height: 255px;
        }

        .chart-toolbar {
          display: flex;
          justify-content: flex-end;
          gap: 22px;
          margin-top: -34px;
          margin-bottom: 8px;
        }

        .chart-filter {
          border: 0;
          background: transparent;
          color: #f3dcc6;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .chart-frame {
          width: 100%;
          border: 0;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.025), rgba(255, 255, 255, 0)),
            linear-gradient(180deg, rgba(96, 117, 162, 0.06), rgba(255, 255, 255, 0.01));
          border-radius: 18px;
          padding: 10px 10px 0;
        }

        .history-chart {
          width: 100%;
          height: auto;
        }

        .chart-grid line {
          stroke: rgba(137, 170, 194, 0.16);
          stroke-width: 1;
        }

        .chart-labels {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 8px;
          padding: 0 8px 8px;
          margin-top: -10px;
          color: #e8d2bf;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .recent-header {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 10px;
          color: #ffebd9;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .recent-list {
          display: grid;
          gap: 8px;
        }

        .recent-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          min-height: 42px;
          padding: 10px 12px;
          border: 0;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          color: #e0d3c3;
          text-align: left;
        }

        .dialog-backdrop {
          position: fixed;
          inset: 0;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(3, 8, 12, 0.76);
          backdrop-filter: blur(10px);
          z-index: 50;
        }

        .dialog-card {
          width: min(100%, 420px);
          padding: 28px 24px;
          text-align: center;
        }

        .dialog-icon {
          display: grid;
          place-items: center;
          width: 58px;
          height: 58px;
          margin: 0 auto 16px;
          border-radius: 16px;
          color: #64fff1;
          background: rgba(100, 255, 241, 0.08);
        }

        .dialog-card h2 {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: 1.5rem;
          color: #fff1e3;
        }

        .dialog-card p {
          margin: 10px 0 0;
          color: #9ab0bf;
          font-size: 1.05rem;
        }

        .dialog-actions {
          display: flex;
          gap: 12px;
          margin-top: 22px;
        }

        .dialog-login,
        .dialog-cancel {
          flex: 1;
          min-height: 48px;
          border: 0;
          border-radius: 14px;
          font-size: 1rem;
          font-weight: 700;
        }

        .dialog-login {
          background: linear-gradient(180deg, #3cf174, #2be06a);
          color: #062d16;
        }

        .dialog-cancel {
          background: rgba(255, 255, 255, 0.06);
          color: #f2e2d5;
        }

        .dialog-error {
          margin-top: 14px;
          border-radius: 12px;
          border: 1px solid rgba(255, 109, 167, 0.22);
          background: rgba(255, 84, 147, 0.12);
          color: #ff8fbe;
          padding: 12px 14px;
          font-size: 1rem;
          font-weight: 700;
        }

        @media (max-width: 1240px) {
          .dashboard-shell {
            grid-template-columns: 1fr;
          }

          .dashboard-topbar {
            grid-template-columns: 1fr;
          }

          .dashboard-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .trade-card,
          .recent-card,
          .hero-card,
          .chart-card {
            grid-column: auto;
            grid-row: auto;
          }
        }

        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .hero-card__header {
            grid-template-columns: 1fr;
          }

          .hero-card__metric {
            text-align: left;
          }

          .topbar-nav {
            overflow-x: auto;
          }
        }

        @media (max-width: 640px) {
          .dashboard-shell {
            padding: 10px;
          }

          .sidebar-link {
            font-size: 0.98rem;
          }

          .stat-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .chart-labels {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .dialog-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
