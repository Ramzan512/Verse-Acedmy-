import GuideLayout from '../components/GuideLayout';
import { Coins, TrendingUp, Bitcoin, PieChart, ShieldAlert } from 'lucide-react';

export default function CryptoGuide() {
  const toc = [
    { id: "what-is", title: "What is Cryptocurrency?" },
    { id: "history", title: "History of Bitcoin" },
    { id: "how-bitcoin", title: "How Bitcoin Works" },
    { id: "ethereum", title: "Ethereum Explained" },
    { id: "altcoins", title: "Altcoins Explained" },
    { id: "stablecoins", title: "Stablecoins Explained" },
    { id: "token-vs-coin", title: "Token vs Coin" },
    { id: "market-cap", title: "Market Capitalization" },
    { id: "trading", title: "Crypto Trading Basics" },
    { id: "risks", title: "Risks and Rewards" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete Cryptocurrency Guide"
      description="From Bitcoin to Altcoins: A comprehensive breakdown of digital currencies and how they are transforming finance."
      icon={<Coins className="w-8 h-8" />}
      readTime="15 min read"
      category="Currencies"
      toc={toc}
    >
      <h2 id="what-is">What is Cryptocurrency?</h2>
      <p>
        A cryptocurrency is a digital or virtual currency that is secured by cryptography, making it nearly impossible to counterfeit or double-spend. Unlike traditional fiat currencies (like the US Dollar or Euro) issued by central banks, cryptocurrencies operate on decentralized networks based on blockchain technology.
      </p>

      <h2 id="history">History of Bitcoin</h2>
      <p>
        Bitcoin was the first decentralized cryptocurrency. Following the 2008 global financial crisis, an anonymous entity known as Satoshi Nakamoto published the Bitcoin whitepaper, detailing a "peer-to-peer electronic cash system." 
      </p>
      <p>
        The Genesis Block (the first block on the Bitcoin blockchain) was mined on January 3, 2009. Embedded in the block's code was a headline from The Times: <em>"Chancellor on brink of second bailout for banks,"</em> underscoring the creator's motivation to build a financial system free from central banking failures.
      </p>

      <h2 id="how-bitcoin">How Bitcoin Works</h2>
      <p>
        Bitcoin relies on a Proof of Work (PoW) consensus mechanism. "Miners" use specialized computers to solve complex math problems to validate transactions. The first to solve it gets to add the next block and is rewarded with newly minted Bitcoin. 
      </p>
      <p>
        Bitcoin has a hard-capped supply: there will never be more than <strong>21 million Bitcoins</strong> in existence. This scarcity is why many refer to Bitcoin as "Digital Gold." Every four years, the reward given to miners is cut in half (an event known as "The Halving"), making new Bitcoins increasingly difficult to acquire.
      </p>

      <div className="bg-verse-blue/5 border border-verse-blue/20 rounded-2xl p-6 my-8 flex flex-col md:flex-row gap-6 items-center">
        <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
          <Bitcoin className="w-8 h-8 text-orange-500" />
        </div>
        <div>
          <h4 className="font-display font-semibold text-slate-900 dark:text-white mt-0 mb-1">Store of Value</h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 mb-0">
            Bitcoin is widely viewed as a long-term store of value and a hedge against inflation, rather than a currency for buying daily coffee, due to its absolute scarcity.
          </p>
        </div>
      </div>

      <h2 id="ethereum">Ethereum Explained</h2>
      <p>
        If Bitcoin is a decentralized calculator, Ethereum is a decentralized supercomputer. Launched by Vitalik Buterin in 2015, Ethereum introduced <strong>Smart Contracts</strong>—self-executing code that runs on the blockchain.
      </p>
      <p>
        With smart contracts, developers can build Decentralized Applications (dApps), NFTs, and decentralized finance (DeFi) protocols on top of the Ethereum network. The native currency of the network is <strong>Ether (ETH)</strong>, which is used to pay for the computational power required to run these contracts (known as "gas fees").
      </p>

      <h2 id="altcoins">Altcoins Explained</h2>
      <p>
        The term "Altcoin" stands for "Alternative Coin." It refers to any cryptocurrency other than Bitcoin. There are thousands of altcoins, each attempting to solve different problems or improve upon Bitcoin's design.
      </p>
      <ul>
        <li><strong>Solana (SOL):</strong> Focuses on high speed and ultra-low transaction costs.</li>
        <li><strong>Polkadot (DOT):</strong> Focuses on interoperability, allowing different blockchains to communicate.</li>
        <li><strong>Chainlink (LINK):</strong> An oracle network that feeds real-world data (like weather or stock prices) into blockchain smart contracts.</li>
      </ul>

      <h2 id="stablecoins">Stablecoins Explained</h2>
      <p>
        Because cryptocurrencies like BTC and ETH are highly volatile, they can be difficult to use for everyday commerce. <strong>Stablecoins</strong> solve this by pegging their value to a stable reserve asset, most commonly the US Dollar.
      </p>
      <p>
        Examples include <strong>USDC</strong> and <strong>USDT</strong>. 1 USDC is always designed to be worth exactly $1.00. They are widely used by traders to protect profits during market downturns without having to convert back to a traditional bank account.
      </p>

      <h2 id="token-vs-coin">Token vs. Coin</h2>
      <div className="grid sm:grid-cols-2 gap-4 my-8">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 className="font-semibold text-lg mb-2 mt-0">Coin</h4>
          <p className="text-sm">A crypto asset that operates on its <strong>own independent blockchain</strong>. <br/><br/>Examples: Bitcoin (BTC), Ethereum (ETH), Solana (SOL).</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 className="font-semibold text-lg mb-2 mt-0">Token</h4>
          <p className="text-sm">A crypto asset built <strong>on top of an existing blockchain</strong> using smart contracts.<br/><br/>Examples: Uniswap (UNI), Shiba Inu (SHIB) on Ethereum.</p>
        </div>
      </div>

      <h2 id="market-cap">Market Capitalization</h2>
      <p>
        When evaluating a cryptocurrency, beginners often look at the price per coin. This is misleading. You should look at the <strong>Market Capitalization (Market Cap)</strong>.
      </p>
      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl font-mono text-sm my-4 text-center">
        Market Cap = Current Price × Circulating Supply
      </div>
      <p>
        A coin priced at $0.01 might seem "cheap," but if there are 1 trillion coins in circulation, its market cap is $10 Billion, meaning it takes a massive amount of new money to double its price. Conversely, a coin priced at $1,000 with a supply of only 1 million has a market cap of $1 Billion.
      </p>

      <h2 id="trading">Crypto Trading Basics</h2>
      <p>
        Crypto trades 24/7, 365 days a year. You can buy crypto on centralized exchanges (CEX) like Coinbase or Binance, or decentralized exchanges (DEX) like Uniswap. 
      </p>
      <p>
        <strong>DCA (Dollar Cost Averaging):</strong> A popular beginner strategy where you buy a fixed dollar amount of crypto on a regular schedule (e.g., $50 every Friday), regardless of the price. This mitigates the stress of trying to "time the market."
      </p>

      <h2 id="risks">Risks and Rewards</h2>
      <p>
        <strong>Rewards:</strong> Early adoption in disruptive technology, borderless transactions, full financial sovereignty, and historically high returns compared to traditional markets.
      </p>
      <p>
        <strong>Risks:</strong> Extreme volatility (prices can drop 50% in a week), regulatory crackdowns, smart contract bugs, and complete loss of funds if you lose your private keys or send funds to the wrong address.
      </p>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Are cryptocurrencies legal?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">In most democratic nations, buying, selling, and holding cryptocurrency is completely legal, though it is subject to capital gains taxes. However, a few countries have restricted or banned its use. Always check your local laws.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">How is cryptocurrency taxed?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">In jurisdictions like the US, UK, and Canada, crypto is generally treated as property. You owe capital gains tax when you sell or trade crypto for a profit. Buying and holding is usually not a taxable event.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
