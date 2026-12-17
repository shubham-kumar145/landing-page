// One small looping scene per feature. They only play while their panel is open (see index.css).
import { Avatar, Icon } from "./ui";

const cut = (name) => `/img/cut/${name}.webp`;

function Photo({ name, person, className = "" }) {
  return <img src={person ? `/img/people/${person}.webp` : cut(name)} alt="" className={`block h-full w-full object-cover ${className}`} />;
}

// Photo posts fan out, get likes, a comment and a new follower
function Moments() {
  return (
    <>
      <div className="s-card s-fan-left"><Photo person="sunset" /></div>
      <div className="s-card s-fan-right"><Photo person="tee" /></div>
      <div className="s-card s-fan-mid"><Photo person="blue-jacket" /></div>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="s-heart" style={{ "--i": i }}>
          <Icon name="heart" filled className="h-full w-full" />
        </span>
      ))}
      <p className="s-bubble s-comment"><Avatar n={1} className="h-7 w-7" /> Where is this jacket from?</p>
      <p className="s-swap s-follow">
        <span>Follow</span>
        <span><Icon name="check" className="h-4 w-4" /> Following</span>
      </p>
    </>
  );
}

// A reel that keeps swiping, with coins for every video watched
function Sparks() {
  return (
    <>
      <div className="s-side-reel s-side-left"><Photo name="plane" /></div>
      <div className="s-side-reel s-side-right"><Photo person="beanie" /></div>
      <div className="s-reel">
        <div className="s-strip">
          {["fedora", "cheer", "young", "fedora"].map((n, i) => (
            <div key={i}><Photo person={n} /></div>
          ))}
        </div>
        <div className="s-rail">
          <Icon name="heart" filled className="h-6 w-6" />
          <Icon name="chat" className="h-6 w-6" />
          <Icon name="send" className="h-6 w-6" />
          <Icon name="save" className="h-6 w-6" />
        </div>
        <p className="s-reel-name">bSparks for you</p>
        <span className="s-progress"><i /></span>
      </div>
      <p className="s-bubble s-wallet"><b className="s-mini-coin">B</b> Coins added</p>
      <b className="s-fly-coin s-mini-coin">B</b>
    </>
  );
}

// Tap a product and it jumps into the bag
function Market() {
  return (
    <>
      <div className="s-card s-product s-p1">
        <Photo name="handbag" /><p>Leather Handbag<b>₹2,699</b></p>
      </div>
      <div className="s-card s-product s-p3">
        <Photo name="perfume" /><p>Eau de Parfum<b>₹1,299</b></p>
      </div>
      <div className="s-card s-product s-p2">
        <Photo name="heels" /><p>High Heels<b>₹1,799</b></p>
        <span className="s-swap s-add">
          <span>Add to bag</span>
          <span><Icon name="check" className="h-4 w-4" /> Added</span>
        </span>
      </div>
      <div className="s-jump"><Photo name="heels" /></div>
      <p className="s-bag"><Icon name="bag" className="h-7 w-7" /><b>1</b></p>
      <svg className="s-cursor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 2l14 11-6.500 1L9 20.500z" fill="#fff" stroke="#1c1819" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </>
  );
}

// Offers on stage, with beams sweeping and tags you can tap
function Spotlights() {
  return (
    <>
      <i className="s-beam s-beam-1" />
      <i className="s-beam s-beam-2" />
      <i className="s-floor" />
      <div className="s-turn">
        <div className="s-card"><Photo person="shopping" /></div>
        <div className="s-card"><Photo person="curls" /></div>
        <div className="s-card"><Photo name="red-heels" /></div>
        <div className="s-card"><Photo name="rail" /></div>
        <div className="s-card"><Photo name="beauty-flatlay" /></div>
      </div>
      <p className="s-bubble s-offer"><Icon name="bag" className="h-4 w-4 text-brand" /> Offer from a shop you follow</p>
      <p className="s-seal">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path
            d="M50 2l9 9 12-5 5 12 13 1-1 13 10 8-7 10 7 10-10 8 1 13-13 1-5 12-12-5-9 9-9-9-12 5-5-12-13-1 1-13-10-8 7-10-7-10 10-8-1-13 13-1 5-12 12 5z"
            fill="#fff"
          />
        </svg>
        <span>For you</span>
      </p>
    </>
  );
}

// A chat that writes itself, from question to order
function Chat() {
  return (
    <div className="s-chat">
      <p className="s-chat-head"><Avatar n={8} className="h-9 w-9" /><span>The Loom Studio<small>Online</small></span></p>
      <p className="s-msg s-me" style={{ "--d": "0.5s" }}>Hi! Is this bag in stock?</p>
      <p className="s-dots" style={{ "--d": "1.1s" }}><i /><i /><i /></p>
      <p className="s-msg" style={{ "--d": "2.1s" }}>Yes, ready to ship. Here it is 👇</p>
      <div className="s-msg s-share" style={{ "--d": "2.8s" }}>
        <img src={cut("handbag")} alt="" />
        <span>Leather Handbag<b>₹2,699</b></span>
      </div>
      <p className="s-msg s-me" style={{ "--d": "3.8s" }}>Love it. Ordering now!</p>
      <p className="s-msg s-done" style={{ "--d": "4.7s" }}><Icon name="check" className="h-4 w-4" /> Order placed</p>
    </div>
  );
}

// Coins rain, spin, and pay part of an order
function Coins() {
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <b key={i} className="s-rain s-mini-coin" style={{ "--i": i, left: `${(i * 37) % 96}%` }}>B</b>
      ))}
      <div className="s-card s-gift"><Photo name="gift" /></div>
      <div className="s-coin">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ transform: `translateZ(${i * 2 - 8}px)` }} />
        ))}
        <b style={{ transform: "translateZ(10px)" }}>B</b>
        <b style={{ transform: "rotateY(180deg) translateZ(10px)" }}>B</b>
      </div>
      <div className="s-pay">
        <p>Your order <b>₹1,299</b></p>
        <span className="s-split"><i /><i /></span>
        <p><span><b className="s-mini-coin">B</b> B-Coins first</span><span>Razorpay for the rest</span></p>
      </div>
    </>
  );
}

export const SCENES = {
  moments: Moments,
  bsparks: Sparks,
  marketplace: Market,
  spotlights: Spotlights,
  chat: Chat,
  rewards: Coins,
};
