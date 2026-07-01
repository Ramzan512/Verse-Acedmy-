import GuideLayout from '../components/GuideLayout';
import { LineChart, Repeat, ArrowDownUp, Coins, PiggyBank, ShieldAlert } from 'lucide-react';

export default function DeFiGuide() {
  const toc = [
    { id: "what-is-defi", title: "What is DeFi?" },
    { id: "how-defi-works", title: "How DeFi Works" },
    { id: "dex", title: "Decentralized Exchanges (DEX)" },
    { id: "lending", title: "Lending" },
    { id: "borrowing", title: "Borrowing" },
    { id: "liquidity-pools", title: "Liquidity Pools" },
    { id: "yield-farming", title: "Yield Farming" },
    { id: "staking", title: "Staking" },
    { id: "risks", title: "Risks in DeFi" },
    { id: "benefits", title: "Benefits of DeFi" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete DeFi Guide"
      description="Decentralized Finance is rebuilding traditional banking services without the middlemen. Learn how lending, borrowing, and trading work in Web3."
      icon={<LineChart className="w-8 h-8" />}
      readTime="14 min read"
      category="Finance"
      toc={toc}
    >
      <h2 id="what-is-defi">What is DeFi?</h2>
      <p>
        <strong>DeFi (Decentralized Finance)</strong> is an umbrella term for financial services built on public blockchains, primarily Ethereum. With DeFi, you can do most of the things that banks support — earn interest, borrow, lend, buy insurance, trade derivatives, and trade assets — but it's faster and doesn't require paperwork or a third party.
      </p>
      <p>
        In traditional finance (TradFi), money is routed through banks, brokerages, and exchanges. These institutions act as gatekeepers, take a cut of every transaction, and have the power to freeze your assets. DeFi replaces these middlemen with <strong>Smart Contracts</strong>.
      </p>

      <h2 id="how-defi-works">How DeFi Works</h2>
      <p>
        DeFi relies heavily on smart contracts—computer code that executes automatically when certain conditions are met. 
      </p>
      <p>
        For example, a traditional loan requires a loan officer to review your credit score, approve the paperwork, and manually transfer the funds. A DeFi loan uses a smart contract: "If user deposits $10,000 of ETH as collateral, automatically release $5,000 of USDC to their wallet." No humans are involved, and it happens in seconds.
      </p>
      
      <div className="bg-verse-blue/5 border border-verse-blue/20 rounded-2xl p-6 my-8 flex items-center gap-4">
        <div className="hidden sm:flex w-12 h-12 bg-verse-blue/10 rounded-full items-center justify-center text-verse-blue">
          <Repeat className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-display font-semibold text-slate-900 dark:text-white mt-0 mb-1">Money Legos</h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 mb-0">
            DeFi applications are open-source and interoperable. Developers can snap them together like Lego bricks to build new, complex financial products (e.g., depositing a token in Protocol A to get a receipt, then staking that receipt in Protocol B).
          </p>
        </div>
      </div>

      <h2 id="dex">Decentralized Exchanges (DEX)</h2>
      <p>
        A DEX is a peer-to-peer marketplace where users can trade cryptocurrencies directly with one another without handing over management of their funds to an intermediary.
      </p>
      <p>
        Unlike a Centralized Exchange (CEX) like Coinbase or Binance, a DEX (like Uniswap or PancakeSwap) does not require you to create an account, provide ID (KYC), or deposit your funds into their custody. You connect your wallet, swap Token A for Token B, and the funds remain entirely in your control.
      </p>

      <h2 id="lending">Lending</h2>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><PiggyBank className="w-6 h-6 text-green-500" /></div>
        <div>
          <p className="mt-0">
            In DeFi lending (using protocols like Aave or Compound), you can deposit your crypto into a smart contract to earn interest. Because there are no bank overhead costs (buildings, employees, executives), the interest rates paid to lenders in DeFi are historically much higher than traditional savings accounts.
          </p>
        </div>
      </div>

      <h2 id="borrowing">Borrowing</h2>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><ArrowDownUp className="w-6 h-6 text-blue-500" /></div>
        <div>
          <p className="mt-0">
            To borrow in DeFi, you don't need a credit check. Instead, loans are <strong>overcollateralized</strong>. If you want to borrow $1,000, you might have to deposit $1,500 worth of Bitcoin as collateral. If you don't repay the loan, or if the value of your collateral drops below a certain threshold, the smart contract automatically sells your collateral to repay the lender (a process called liquidation).
          </p>
        </div>
      </div>

      <h2 id="liquidity-pools">Liquidity Pools (AMMs)</h2>
      <p>
        Traditional exchanges use an "order book" matching buyers and sellers. DEXs use an Automated Market Maker (AMM) system relying on <strong>Liquidity Pools</strong>.
      </p>
      <p>
        A liquidity pool is a smart contract containing funds locked by users. Let's say there is an ETH/USDC pool. When a trader wants to swap USDC for ETH, they don't trade with another person; they trade directly against the pool. 
      </p>
      <p>
        Anyone can provide funds to these pools to become a "Liquidity Provider" (LP). In exchange for providing the funds that make trading possible, LPs earn a percentage of the trading fees generated by the pool.
      </p>

      <h2 id="yield-farming">Yield Farming</h2>
      <p>
        Yield farming is the practice of moving your crypto assets around different DeFi protocols to generate the highest possible returns (yield). For example, a protocol might incentivize users to provide liquidity by giving them free protocol tokens on top of their normal trading fees. Yield farmers constantly chase these temporary incentives. It is highly complex and risky.
      </p>

      <h2 id="staking">Staking</h2>
      <p>
        While sometimes used interchangeably with yield farming, true staking involves locking up your cryptocurrency to help secure a Proof of Stake blockchain network (like Ethereum or Solana). In exchange for helping secure the network, you are rewarded with newly minted coins.
      </p>

      <h2 id="risks">Risks in DeFi</h2>
      <ul className="space-y-4">
        <li>
          <strong>Smart Contract Risk:</strong> If there is a bug or flaw in the protocol's code, hackers can exploit it to drain all the funds in the liquidity pool. Once funds are stolen in DeFi, there is no insurance to make you whole.
        </li>
        <li>
          <strong>Impermanent Loss:</strong> A risk specific to providing liquidity to pools. If the price of the tokens in the pool changes significantly compared to when you deposited them, you might end up with less value than if you had simply held the tokens in your wallet.
        </li>
        <li>
          <strong>Rug Pulls:</strong> Scams where anonymous developers create a new protocol or token, attract user funds, and then suddenly run away with all the money.
        </li>
      </ul>

      <h2 id="benefits">Benefits of DeFi</h2>
      <ul>
        <li><strong>Permissionless:</strong> Anyone with an internet connection can access financial services. No credit checks, no geographic restrictions.</li>
        <li><strong>Non-Custodial:</strong> You never hand over control of your money to a third party.</li>
        <li><strong>Transparent:</strong> The code and the balance sheets of DeFi protocols are public on the blockchain for anyone to audit.</li>
        <li><strong>Composability:</strong> The ability for developers to rapidly innovate by stacking protocols together.</li>
      </ul>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Who regulates DeFi?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Currently, DeFi operates in a regulatory gray area. Because there is no central company running the protocols (they are autonomous code), traditional financial regulations are difficult to apply. Users are solely responsible for their own risks.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Is DeFi insured like my bank account?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">No. Unlike traditional banks which have FDIC insurance, most DeFi deposits are completely uninsured. If the protocol is hacked, your funds are gone. There are some decentralized insurance protocols (like Nexus Mutual), but they require purchasing coverage separately.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
