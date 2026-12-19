import {
  CalendarClock,
  CheckCircle2,
  Dumbbell,
  Gem,
  Lock,
  MessageCircle,
  Scissors,
  ShieldCheck,
} from "lucide-react";

import type { MockupKind } from "@/lib/project-previews";

/** Lightweight static UI cards rendered inside showcase and project preview frames. */
export function BespokeMiniUi({ kind }: { kind: MockupKind }) {
  if (kind === "auth-vault") {
    return (
      <div className="mini-ui mini-ui-vault" aria-hidden="true">
        <div className="mini-ui-topbar">
          <span className="mini-ui-pill is-mint">
            <Lock /> AES-256 VAULT
          </span>
          <span className="mini-ui-timer">24s</span>
        </div>
        <div className="mini-ui-vault-core">
          <div className="mini-ui-ring">
            <ShieldCheck />
          </div>
          <div>
            <div className="mini-ui-code">492 817</div>
            <div className="mini-ui-caption">Primary Workspace · TOTP</div>
          </div>
        </div>
        <div className="mini-ui-bars">
          <span style={{ width: "86%" }} />
        </div>
      </div>
    );
  }

  if (kind === "whatsapp-crm") {
    return (
      <div className="mini-ui mini-ui-chat" aria-hidden="true">
        <div className="mini-ui-topbar">
          <span className="mini-ui-pill is-mint">
            <MessageCircle /> CLOUD API
          </span>
          <span className="mini-ui-status">Online</span>
        </div>
        <div className="mini-ui-bubbles">
          <div className="mini-bubble is-in">Hi! Can I book a consultation for tomorrow?</div>
          <div className="mini-bubble is-out">
            Confirmed for 11:30 AM — synced to AlaiyaHub CRM.
          </div>
        </div>
        <div className="mini-ui-footer-row">
          <span>Routed: Sales Desk</span>
          <span>Auto-Synced</span>
        </div>
      </div>
    );
  }

  if (kind === "iconic-salon") {
    return (
      <div className="mini-ui mini-ui-salon" aria-hidden="true">
        <div className="mini-ui-topbar">
          <span className="mini-ui-pill is-warm">
            <Scissors /> SIGNATURE CARE
          </span>
          <span className="mini-ui-caption">Today</span>
        </div>
        <div className="mini-salon-title">Hair, Styling &amp; Beauty Rituals</div>
        <div className="mini-salon-slots">
          <span>10:30 AM</span>
          <span className="is-selected">01:15 PM</span>
          <span>04:00 PM</span>
        </div>
        <div className="mini-ui-footer-row">
          <span>Instant Slot Reservation</span>
          <span>Book Look</span>
        </div>
      </div>
    );
  }

  if (kind === "life-fitness") {
    return (
      <div className="mini-ui mini-ui-fitness" aria-hidden="true">
        <div className="mini-ui-topbar">
          <span className="mini-ui-pill is-mint">
            <Dumbbell /> TRAINING FLOOR
          </span>
          <span className="mini-ui-status">Peak Focus</span>
        </div>
        <div className="mini-fitness-meters">
          <div>
            <span>Strength</span>
            <div>
              <i style={{ width: "88%" }} />
            </div>
          </div>
          <div>
            <span>Conditioning</span>
            <div>
              <i style={{ width: "74%" }} />
            </div>
          </div>
          <div>
            <span>Mobility</span>
            <div>
              <i style={{ width: "64%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ca-firm") {
    return (
      <div className="mini-ui mini-ui-ca" aria-hidden="true">
        <div className="mini-ui-topbar">
          <span className="mini-ui-pill is-electric">
            <CalendarClock /> STATUTORY RADAR
          </span>
          <span className="mini-ui-caption">FY 26–27</span>
        </div>
        <div className="mini-ca-list">
          <div>
            <span>GSTR-3B Monthly</span>
            <b>
              <CheckCircle2 /> Filed
            </b>
          </div>
          <div>
            <span>Client Vault Sync</span>
            <b>
              <Lock /> Encrypted
            </b>
          </div>
          <div>
            <span>ITR Audit Queue</span>
            <b>12 Active</b>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-ui mini-ui-jewels" aria-hidden="true">
      <div className="mini-ui-topbar">
        <span className="mini-ui-pill is-gold">
          <Gem /> 22K HERITAGE
        </span>
        <span className="mini-ui-caption">Certified</span>
      </div>
      <div className="mini-jewels-center">
        <div className="mini-jewels-emblem">
          <Gem />
        </div>
        <div>
          <div className="mini-jewels-name">Bridal &amp; Everyday Gold</div>
          <div className="mini-ui-caption">Handcrafted Certified Diamonds</div>
        </div>
      </div>
      <div className="mini-ui-footer-row">
        <span>BIS Hallmarked</span>
        <span>Lookbook</span>
      </div>
    </div>
  );
}
