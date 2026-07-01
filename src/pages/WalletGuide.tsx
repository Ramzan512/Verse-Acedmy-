import GuideLayout from '../components/GuideLayout';
import { Wallet, ShieldAlert, Key, Smartphone, HardDrive, AlertTriangle } from 'lucide-react';

export default function WalletGuide() {
  const toc = [
    { id: "what-is", title: "What is a Crypto Wallet?" },
    { id: "how-they-work", title: "How Crypto Wallets Work" },
    { id: "keys", title: "Public Key vs Private Key" },
    { id: "seed-phrase", title: "What is a Seed Phrase?" },
    { id: "hot-wallets", title: "Hot Wallets Explained" },
    { id: "cold-wallets", title: "Cold Wallets Explained" },
    { id: "creation", title: "How to Create a Wallet" },
    { id: "send-receive", title: "Sending & Receiving" },
    { id: "security", title: "Security Best Practices" },
    { id: "mistakes", title: "Common Mistakes" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete Crypto Wallet Guide"
      description="Everything you need to know to safely store, manage, and protect your digital assets in Web3."
      icon={<Wallet className="w-8 h-8" />}
      readTime="12 min read"
      category="Essentials"
      toc={toc}
    >
      <h2 id="what-is">What is a Crypto Wallet?</h2>
      <p>
        A crypto wallet is a software program or physical device that allows you to store your cryptocurrency and interact with blockchain networks. Despite the name "wallet," it doesn't actually hold your coins like a physical wallet holds cash. Instead, your coins live on the blockchain, and your wallet holds the <strong>keys</strong> required to access and manage them.
      </p>

      <h2 id="how-they-work">How Crypto Wallets Work</h2>
      <p>
        To understand wallets, you need to understand cryptography. When you create a wallet, the software generates a pair of cryptographic keys: a Public Key and a Private Key. The wallet uses these keys to read the blockchain to find your balance, and signs transactions on your behalf when you want to send funds.
      </p>

      <h2 id="keys">Public Key vs. Private Key</h2>
      <div className="grid sm:grid-cols-2 gap-6 my-8">
        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <GlobeIcon />
          <h4 className="font-semibold text-lg mb-2 mt-4 text-slate-900 dark:text-white">Public Key</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Think of this as your bank account number. It is safe to share with others so they can send you funds. Your wallet address (e.g., <code>0x71C...</code>) is derived from this key.
          </p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-100 dark:border-red-900/30">
          <KeyIcon className="text-red-500" />
          <h4 className="font-semibold text-lg mb-2 mt-4 text-red-900 dark:text-red-400">Private Key</h4>
          <p className="text-sm text-red-800 dark:text-red-300">
            Think of this as your PIN or ATM password. It proves ownership of the funds at the public address. <strong>Never share this with anyone.</strong>
          </p>
        </div>
      </div>

      <h2 id="seed-phrase">What is a Seed Phrase?</h2>
      <p>
        A seed phrase (or recovery phrase) is a master password, usually a sequence of 12 or 24 random words. It is generated when you first create a non-custodial wallet.
      </p>
      <div className="bg-verse-blue/5 border-l-4 border-verse-blue p-6 rounded-r-2xl my-6">
        <p className="m-0 font-medium text-slate-800 dark:text-slate-200">
          <strong>Crucial Rule:</strong> If you lose your phone or your computer breaks, you can enter your seed phrase into a new wallet to recover all your funds. If someone else gets your seed phrase, they can steal all your funds. <em>Not your keys, not your crypto.</em>
        </p>
      </div>

      <h2 id="hot-wallets">Hot Wallets Explained</h2>
      <p>
        Hot wallets are software wallets that are connected to the internet. They can take the form of mobile apps, desktop applications, or browser extensions.
      </p>
      <ul>
        <li><strong>Examples:</strong> MetaMask, Trust Wallet, Phantom, Coinbase Wallet.</li>
        <li><strong>Pros:</strong> Convenient for daily use, trading, and interacting with dApps (Decentralized Applications). Free to download.</li>
        <li><strong>Cons:</strong> Because they are connected to the internet, they are vulnerable to malware, phishing, and hacks.</li>
      </ul>

      <h2 id="cold-wallets">Cold Wallets Explained</h2>
      <p>
        Cold wallets (hardware wallets) are physical devices, often resembling USB drives, that store your private keys entirely offline.
      </p>
      <ul>
        <li><strong>Examples:</strong> Ledger Nano X, Trezor Model T, Coldcard.</li>
        <li><strong>Pros:</strong> Maximum security. Even if your computer is infected with a virus, the hacker cannot extract your private keys from the hardware wallet.</li>
        <li><strong>Cons:</strong> Cost money ($50-$200). Less convenient for quick, daily trades as you physically need the device to approve transactions.</li>
      </ul>

      <h2 id="creation">How to Create a Wallet Step-by-Step</h2>
      <ol>
        <li><strong>Choose a Wallet:</strong> Select a reputable hot wallet like MetaMask (for Ethereum) or Phantom (for Solana).</li>
        <li><strong>Download the Official App:</strong> Ensure you are on the official website or verified app store page to avoid fake phishing apps.</li>
        <li><strong>Create New Wallet:</strong> Open the app and select "Create New Wallet."</li>
        <li><strong>Backup Seed Phrase:</strong> The app will show you your 12-24 word seed phrase. <em>Write it down on physical paper with a pen.</em> Do not take a screenshot. Do not save it in your notes app.</li>
        <li><strong>Verify Seed Phrase:</strong> The app will ask you to enter the words back to confirm you saved them.</li>
        <li><strong>Create a Password:</strong> Create a strong password to lock the app on your current device.</li>
      </ol>

      <h2 id="send-receive">How to Send and Receive Crypto</h2>
      <p><strong>To Receive:</strong> Click the "Receive" button in your wallet. It will display a QR code and a long string of characters (your address). Copy this address and provide it to the sender.</p>
      <p><strong>To Send:</strong> Click "Send," paste the recipient's address carefully, enter the amount, and confirm. Always double-check the first and last 4 characters of the address before confirming!</p>

      <h2 id="security">Wallet Security Best Practices</h2>
      <ul className="space-y-3">
        <li className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-verse-blue shrink-0 mt-1" />
          <span><strong>Physical Backup:</strong> Store your written seed phrase in a fireproof safe or safety deposit box.</span>
        </li>
        <li className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-verse-blue shrink-0 mt-1" />
          <span><strong>Beware of Phishing:</strong> Never type your seed phrase into a website popup or give it to "customer support."</span>
        </li>
        <li className="flex items-start gap-3">
          <HardDrive className="w-6 h-6 text-verse-blue shrink-0 mt-1" />
          <span><strong>Use Hardware for Large Bags:</strong> Keep 90% of your net worth in a cold wallet, and only 10% in a hot wallet for daily use.</span>
        </li>
      </ul>

      <h2 id="mistakes">Common Mistakes Beginners Make</h2>
      <p>
        The most devastating mistake is <strong>storing a seed phrase digitally</strong>. Hackers write scripts that constantly scan Google Drive, iCloud, Evernote, and email accounts for lists of 12 words. If you take a screenshot of your phrase on your iPhone, it uploads to iCloud, and your funds are immediately at risk.
      </p>
      <p>
        Another common mistake is sending crypto to the <strong>wrong network</strong>. If you send Ethereum to a Bitcoin address, the funds are permanently lost. Always ensure the sender and receiver are using the exact same blockchain network.
      </p>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">What happens if I delete my wallet app?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Nothing bad happens to your crypto. Your crypto lives on the blockchain, not in the app. You simply redownload the app, select "Import Wallet," and enter your seed phrase to regain access.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Can a transaction be reversed?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">No. Blockchain transactions are immutable. Once a transaction is confirmed, it is permanent. There is no customer service line to call for a refund. Always double-check addresses.</p>
        </div>
      </div>
    </GuideLayout>
  );
}

function GlobeIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-blue-500 mb-3"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>;
}

function KeyIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props} className={`w-8 h-8 mb-3 ${props.className}`}><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg>;
}
