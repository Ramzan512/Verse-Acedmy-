import GuideLayout from '../components/GuideLayout';
import { Blocks, Key, Globe, Shield, RefreshCw } from 'lucide-react';

export default function BlockchainGuide() {
  const toc = [
    { id: "what-is", title: "What is Blockchain?" },
    { id: "history", title: "History of Blockchain" },
    { id: "how-blocks-work", title: "How Blocks Work" },
    { id: "transactions", title: "What are Transactions?" },
    { id: "decentralization", title: "What is Decentralization?" },
    { id: "consensus", title: "Consensus Mechanisms" },
    { id: "pow", title: "Proof of Work" },
    { id: "pos", title: "Proof of Stake" },
    { id: "benefits", title: "Benefits of Blockchain" },
    { id: "use-cases", title: "Blockchain Use Cases" },
    { id: "limitations", title: "Blockchain Limitations" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete Blockchain Guide"
      description="Understand the revolutionary technology behind cryptocurrency, Web3, and the decentralized future."
      icon={<Blocks className="w-8 h-8" />}
      readTime="10 min read"
      category="Fundamentals"
      toc={toc}
    >
      <h2 id="what-is">What is Blockchain?</h2>
      <p>
        At its core, a <strong>blockchain</strong> is a decentralized, distributed, and public digital ledger that is used to record transactions across many computers. The record cannot be altered retroactively without the alteration of all subsequent blocks and the consensus of the network.
      </p>
      <p>
        Think of it as a shared Google Document where everyone can see the changes, but no single person owns the document, and nobody can delete past entries. Once information is written to a blockchain, it is nearly impossible to change or delete it. This creates a permanent, secure, and trustless system of record.
      </p>

      <div className="bg-verse-blue/5 border border-verse-blue/20 rounded-2xl p-6 my-8">
        <h4 className="flex items-center gap-2 font-display font-semibold text-slate-900 dark:text-white mb-2 mt-0">
          <Key className="w-5 h-5 text-verse-blue" />
          Key Takeaway
        </h4>
        <p className="mb-0 text-slate-700 dark:text-slate-300">
          Blockchain is a secure, decentralized database. It removes the need for trusted third parties (like banks) by using cryptography and community consensus.
        </p>
      </div>

      <h2 id="history">History of Blockchain</h2>
      <p>
        While the concepts behind blockchain date back to the early 1990s (when researchers Stuart Haber and W. Scott Stornetta proposed a cryptographically secured chain of blocks), the technology was popularized in 2008 by a person (or group of people) using the pseudonym <strong>Satoshi Nakamoto</strong>.
      </p>
      <p>
        Nakamoto integrated blockchain into a digital currency proposal titled <em>"Bitcoin: A Peer-to-Peer Electronic Cash System."</em> Bitcoin became the first successful implementation of blockchain technology, proving that a digital currency could operate without a central authority.
      </p>

      <h2 id="how-blocks-work">How Blocks Work</h2>
      <p>
        A blockchain gets its name from how it stores data: in blocks that are chained together.
      </p>
      <ul>
        <li><strong>Data:</strong> The block stores data. In Bitcoin's case, this is transaction data (sender, receiver, amount).</li>
        <li><strong>Hash:</strong> Each block has a unique identifier called a hash. It's like a fingerprint. If the data inside the block changes even slightly, the hash changes completely.</li>
        <li><strong>Hash of Previous Block:</strong> This is what creates the "chain." Every block contains the hash of the block before it. If someone tries to tamper with a block, its hash changes, making the following blocks invalid.</li>
      </ul>

      <h2 id="transactions">What are Transactions?</h2>
      <p>
        A transaction is any transfer of value or data on the blockchain network. When a user initiates a transaction, it is broadcast to a peer-to-peer network consisting of computers, known as nodes. These nodes then validate the transaction and the user's status using known algorithms.
      </p>

      <h2 id="decentralization">What is Decentralization?</h2>
      <p>
        Decentralization is the transfer of control and decision-making from a centralized entity (individual, corporation, or group of actors) to a distributed network. 
      </p>
      <p>
        In traditional finance, a bank acts as a central authority. In Web3, the network of computers (nodes) collectively agrees on the state of the ledger. This means there is no single point of failure, no central censorship, and no single entity controlling your assets.
      </p>
      
      <div className="grid sm:grid-cols-2 gap-4 my-8">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <Globe className="w-8 h-8 text-blue-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2 mt-0">Centralized</h4>
          <p className="text-sm">Data stored on a single server or cluster. Controlled by one company. Vulnerable to single-point failures.</p>
        </div>
        <div className="bg-verse-blue/5 p-6 rounded-2xl border border-verse-blue/30">
          <RefreshCw className="w-8 h-8 text-verse-blue mb-3" />
          <h4 className="font-semibold text-lg mb-2 mt-0">Decentralized</h4>
          <p className="text-sm">Data copied across thousands of nodes worldwide. Controlled by protocol rules. Highly resilient.</p>
        </div>
      </div>

      <h2 id="consensus">Blockchain Consensus Mechanisms</h2>
      <p>
        Since there is no central authority, how do nodes agree on which transactions are valid? They use <strong>Consensus Mechanisms</strong>. These are rules that dictate how the network reaches an agreement on the current state of the ledger.
      </p>

      <h3 id="pow">Proof of Work (PoW)</h3>
      <p>
        Proof of Work is the original consensus mechanism used by Bitcoin. It requires participants (miners) to expend computational power to solve complex mathematical puzzles. The first miner to solve the puzzle gets the right to add the next block to the chain and receives a block reward.
      </p>
      <p>
        <strong>Pros:</strong> Extremely secure, battle-tested.<br />
        <strong>Cons:</strong> High energy consumption, slow transaction speeds.
      </p>

      <h3 id="pos">Proof of Stake (PoS)</h3>
      <p>
        Proof of Stake is a newer consensus mechanism used by Ethereum (since the "Merge") and many other blockchains. Instead of using computational power, validators "stake" (lock up) their cryptocurrency as collateral. The network randomly selects a validator to propose the next block based on the amount they have staked.
      </p>
      <p>
        <strong>Pros:</strong> 99% more energy-efficient than PoW, faster, more scalable.<br />
        <strong>Cons:</strong> Can lead to wealth concentration (the rich get richer).
      </p>

      <h2 id="benefits">Benefits of Blockchain</h2>
      <ul>
        <li><strong>Transparency:</strong> All transactions are visible on the public ledger.</li>
        <li><strong>Immutability:</strong> Once data is written, it cannot be tampered with.</li>
        <li><strong>Security:</strong> Cryptography makes unauthorized changes nearly impossible.</li>
        <li><strong>Trustless:</strong> You don't need to trust the other party; you trust the math.</li>
        <li><strong>24/7 Availability:</strong> Blockchains never close, unlike traditional banks.</li>
      </ul>

      <h2 id="use-cases">Blockchain Use Cases</h2>
      <p>Beyond cryptocurrencies, blockchain is being used for:</p>
      <ul>
        <li><strong>Supply Chain Management:</strong> Tracking products from factory to consumer to ensure authenticity.</li>
        <li><strong>Healthcare:</strong> Securely sharing patient records across different medical facilities.</li>
        <li><strong>Voting:</strong> Creating transparent, tamper-proof digital voting systems.</li>
        <li><strong>Real Estate:</strong> Tokenizing property to allow fractional ownership.</li>
        <li><strong>Decentralized Identity:</strong> Giving users control over their personal data without relying on tech giants.</li>
      </ul>

      <h2 id="limitations">Blockchain Limitations</h2>
      <p>
        Despite its potential, blockchain faces several hurdles. <strong>Scalability</strong> is a major issue; networks like Bitcoin and Ethereum struggle to process high volumes of transactions quickly, leading to high fees. There are also <strong>regulatory uncertainties</strong> as governments figure out how to classify and tax crypto assets. Finally, the <strong>user experience</strong> is still complex for average consumers, requiring the management of private keys and seed phrases.
      </p>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Is blockchain the same as Bitcoin?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">No. Blockchain is the underlying technology, while Bitcoin is a specific cryptocurrency that uses a blockchain to operate. Think of blockchain as the internet, and Bitcoin as email.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Can a blockchain be hacked?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">The core blockchain protocols (like Bitcoin) are incredibly secure and have never been hacked. However, the applications built on top of them (like exchanges, smart contracts, or individual wallets) can be vulnerable to exploits or phishing.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">What is a 51% attack?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">It occurs when a single entity or group gains control of over 50% of a blockchain's mining power (PoW) or staked tokens (PoS). They could then theoretically reverse transactions or double-spend coins. This is highly unlikely on large networks like Bitcoin due to the massive cost required.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
