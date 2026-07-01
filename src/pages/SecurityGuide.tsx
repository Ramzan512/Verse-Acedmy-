import GuideLayout from '../components/GuideLayout';
import { ShieldAlert, Key, Link2Off, EyeOff, AlertTriangle, HardDrive, Smartphone } from 'lucide-react';

export default function SecurityGuide() {
  const toc = [
    { id: "golden-rule", title: "The Golden Rule" },
    { id: "seed-phrase", title: "Seed Phrase Security" },
    { id: "private-keys", title: "Private Key Protection" },
    { id: "phishing", title: "Phishing Attacks" },
    { id: "scam-tokens", title: "Scam Tokens & Airdrops" },
    { id: "rug-pulls", title: "Rug Pulls" },
    { id: "smart-contracts", title: "Smart Contract Risks" },
    { id: "hardware-wallets", title: "Hardware Wallets" },
    { id: "2fa", title: "2FA Security" },
    { id: "safe-browsing", title: "Safe Browsing Practices" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete Web3 Security Guide"
      description="In Web3, you are your own bank. Learn how to protect your assets from hackers, scammers, and your own mistakes."
      icon={<ShieldAlert className="w-8 h-8" />}
      readTime="15 min read"
      category="Security"
      toc={toc}
    >
      <div className="bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 p-6 rounded-r-2xl my-8">
        <h2 id="golden-rule" className="text-red-900 dark:text-red-400 mt-0 mb-2 border-none">The Golden Rule of Web3</h2>
        <p className="m-0 font-medium text-red-800 dark:text-red-300">
          There is no "Forgot Password" button. There is no customer support hotline to reverse a transaction. If you make a mistake or get hacked, your funds are permanently gone. <strong>Security is entirely your responsibility.</strong>
        </p>
      </div>

      <h2 id="seed-phrase">Seed Phrase Security</h2>
      <p>
        Your 12-24 word seed phrase is the master key to all your funds. If someone gets it, they can drain your wallet instantly.
      </p>
      <ul>
        <li><strong>NEVER</strong> type your seed phrase into a website. Only enter it directly into the official wallet app when restoring a wallet.</li>
        <li><strong>NEVER</strong> take a photo or screenshot of it. (Cloud backups get hacked).</li>
        <li><strong>NEVER</strong> store it in a digital note (Evernote, Apple Notes, Google Drive).</li>
        <li><strong>DO</strong> write it down with a pen on paper (or engrave it on metal) and store it in a secure, fireproof location.</li>
      </ul>

      <h2 id="private-keys">Private Key Protection</h2>
      <p>
        While your seed phrase unlocks the whole wallet, individual accounts have private keys. Scammers on Twitter or Discord often pose as "support agents" and ask for your private key to "fix your stuck transaction." 
      </p>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Key className="w-6 h-6 text-yellow-500" /></div>
        <div>
          <p className="mt-0">
            <strong>Rule:</strong> Legitimate support will never ask for your seed phrase or private key. Anyone asking for it is a scammer trying to steal your money. Block them immediately.
          </p>
        </div>
      </div>

      <h2 id="phishing">Phishing Attacks</h2>
      <p>
        Phishing is when scammers create a fake website that looks identical to a real one (like Uniswap or OpenSea). When you connect your wallet and click "approve," you are actually signing a malicious transaction that drains your wallet.
      </p>
      <ul>
        <li>Always double-check the URL. Scammers use slight misspellings (e.g., <code>unlswap.org</code> instead of <code>uniswap.org</code>).</li>
        <li>Bookmark the official links of apps you use frequently.</li>
        <li>Never click links sent via Twitter DMs or Discord direct messages.</li>
      </ul>

      <h2 id="scam-tokens">Scam Tokens & Fake Airdrops</h2>
      <p>
        You might wake up one day and see a strange new token worth "$50,000" in your wallet. This is a trap. 
      </p>
      <p>
        When you try to sell this fake token on an exchange, the smart contract will throw an error and direct you to a website to "claim" or "unlock" the tokens. By connecting to that site and approving the transaction, you give the scammers permission to drain your real assets (like ETH or USDC).
      </p>
      <p><strong>Action:</strong> Ignore tokens you didn't buy. Do not interact with them.</p>

      <h2 id="rug-pulls">Rug Pulls</h2>
      <p>
        A rug pull occurs when developers launch a new project, pump up the hype, attract investment, and then suddenly abandon the project, taking all the liquidity with them. The token's price drops to zero.
      </p>
      <p><strong>How to avoid:</strong> Stick to established projects. If an anonymous team is promising 10,000% guaranteed returns on a new token, it is almost certainly a scam.</p>

      <h2 id="smart-contracts">Smart Contract Risks & Approvals</h2>
      <p>
        When you use a Web3 app, you have to click "Approve" in your wallet. This signs a smart contract giving the app permission to spend your tokens. 
      </p>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Link2Off className="w-6 h-6 text-red-500" /></div>
        <div>
          <p className="mt-0">
            Many users blindly approve unlimited spending limits. If that app gets hacked later, the hacker can use your old approval to drain your wallet. 
            <br/><br/>
            <strong>Best Practice:</strong> Use tools like <em>Revoke.cash</em> regularly to revoke permissions you gave to dApps you no longer use.
          </p>
        </div>
      </div>

      <h2 id="hardware-wallets">Hardware Wallets (Cold Storage)</h2>
      <p>
        For anyone holding a significant amount of crypto, a hardware wallet (like Ledger or Trezor) is mandatory. 
      </p>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><HardDrive className="w-6 h-6 text-slate-500" /></div>
        <div>
          <p className="mt-0">
            Hardware wallets store your private keys on an encrypted physical chip that never connects to the internet. Even if your computer is riddled with viruses and keyloggers, the hackers cannot steal your crypto because they physically need the device to press the buttons and approve transactions.
          </p>
        </div>
      </div>

      <h2 id="2fa">2FA Security (For Centralized Exchanges)</h2>
      <p>
        If you leave your crypto on an exchange like Coinbase or Binance, you must secure your account properly.
      </p>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Smartphone className="w-6 h-6 text-blue-500" /></div>
        <div>
          <p className="mt-0">
            <strong>NEVER use SMS for Two-Factor Authentication (2FA).</strong> Hackers can easily perform a "SIM Swap" attack by tricking your mobile provider into transferring your phone number to their SIM card, allowing them to intercept your security codes.
            <br/><br/>
            <strong>DO use an Authenticator App</strong> (like Google Authenticator or Authy) or a hardware security key (like YubiKey).
          </p>
        </div>
      </div>

      <h2 id="safe-browsing">Safe Browsing Practices</h2>
      <ul>
        <li><strong>Use a dedicated browser profile:</strong> Have a browser profile (e.g., in Chrome or Brave) dedicated solely to crypto. Don't install random extensions on it.</li>
        <li><strong>Burner Wallets:</strong> Have one "Cold Wallet" for long-term savings that never interacts with random smart contracts. Have a separate "Hot Wallet" (burner) with only a small amount of funds for minting NFTs or trying out new apps.</li>
      </ul>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">What should I do if my wallet is drained?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Unfortunately, the funds are gone and cannot be recovered. You should immediately abandon that wallet—do not send any more funds to it, as the hacker still has the keys. Create a brand new wallet with a new seed phrase.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Are password managers safe for seed phrases?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">While password managers (like 1Password) are highly secure for normal passwords, it is still not recommended to store your seed phrase in them. A cloud breach or a compromised master password would expose your entire net worth. Stick to physical paper or metal.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
