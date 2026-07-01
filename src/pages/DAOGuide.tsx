import GuideLayout from '../components/GuideLayout';
import { Users, Vote, Scale, Users2, ShieldAlert } from 'lucide-react';

export default function DAOGuide() {
  const toc = [
    { id: "what-is", title: "What is a DAO?" },
    { id: "how-daos-work", title: "How DAOs Work" },
    { id: "governance-tokens", title: "Governance Tokens" },
    { id: "voting-systems", title: "Voting Systems" },
    { id: "treasury", title: "Treasury Management" },
    { id: "examples", title: "Real DAO Examples" },
    { id: "benefits", title: "Benefits and Challenges" },
    { id: "future", title: "Future of DAOs" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete DAO Guide"
      description="Decentralized Autonomous Organizations are changing how humans coordinate, build products, and manage capital on the internet."
      icon={<Users className="w-8 h-8" />}
      readTime="11 min read"
      category="Governance"
      toc={toc}
    >
      <h2 id="what-is">What is a DAO?</h2>
      <p>
        A <strong>DAO (Decentralized Autonomous Organization)</strong> is an internet-native organization collectively owned and managed by its members. Unlike traditional companies, DAOs have no central leadership (no CEO, no board of directors). Decisions are made from the bottom-up, governed by proposals and voting to ensure everyone in the organization has a voice.
      </p>
      <p>
        Think of it like an internet community with a shared bank account, where the rules are written into computer code (smart contracts) rather than corporate bylaws.
      </p>

      <h2 id="how-daos-work">How DAOs Work</h2>
      <p>
        The backbone of a DAO is its smart contract. The smart contract defines the rules of the organization and holds the group's treasury. Once the contract is live on the blockchain, no one can change the rules except by a vote.
      </p>
      <ol>
        <li><strong>Rule Creation:</strong> A core team of community members writes the smart contract.</li>
        <li><strong>Funding & Token Issuance:</strong> The DAO needs funds to operate and a way for members to vote. It issues tokens. Buying these tokens gives members voting rights.</li>
        <li><strong>Deployment:</strong> The code is deployed to the blockchain. From this point on, all decisions (like how to spend funds) require a community vote.</li>
      </ol>

      <div className="grid sm:grid-cols-2 gap-4 my-8">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <Users2 className="w-8 h-8 text-blue-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2 mt-0">Traditional Company</h4>
          <ul className="text-sm space-y-2 mb-0">
            <li>Top-down hierarchy (CEO makes decisions)</li>
            <li>Closed-door meetings</li>
            <li>Financials are private (until quarterly reports)</li>
            <li>Requires trust in management</li>
          </ul>
        </div>
        <div className="bg-verse-blue/5 p-6 rounded-2xl border border-verse-blue/30">
          <Scale className="w-8 h-8 text-verse-blue mb-3" />
          <h4 className="font-semibold text-lg mb-2 mt-0">DAO</h4>
          <ul className="text-sm space-y-2 mb-0">
            <li>Flat hierarchy (Token holders vote)</li>
            <li>Proposals discussed publicly</li>
            <li>Financials are public on the blockchain</li>
            <li>Trustless (enforced by code)</li>
          </ul>
        </div>
      </div>

      <h2 id="governance-tokens">Governance Tokens</h2>
      <p>
        Membership and voting power in a DAO are usually represented by <strong>Governance Tokens</strong>. Just as owning shares in a company gives you voting rights at shareholder meetings, holding a DAO's token gives you the right to vote on proposals.
      </p>
      <p>
        Usually, the more tokens you hold, the more voting power you have (1 token = 1 vote). These tokens can often be bought and sold on cryptocurrency exchanges, meaning anyone can buy their way into the organization.
      </p>

      <h2 id="voting-systems">Voting Systems</h2>
      <p>
        When a member wants to make a change (e.g., "Let's spend $50,000 to hire a new developer"), they submit a proposal.
      </p>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Vote className="w-6 h-6 text-purple-500" /></div>
        <div>
          <p className="mt-0">
            Token holders then vote on the proposal. If a majority (or a required quorum) approves it, the smart contract automatically executes the action—for instance, automatically transferring the $50,000 from the treasury to the developer's wallet. 
          </p>
        </div>
      </div>

      <h2 id="treasury">Treasury Management</h2>
      <p>
        The DAO's treasury is a smart contract wallet that holds the organization's funds. No single person has the private key to this wallet. Instead, funds can only be moved if a proposal successfully passes a community vote. This prevents any rogue member or "CEO" from running away with the company funds.
      </p>

      <h2 id="examples">Real DAO Examples</h2>
      <ul>
        <li><strong>Uniswap (UNI):</strong> One of the largest DAOs. UNI token holders vote on how to develop the Uniswap decentralized exchange and how to spend its multi-billion dollar treasury.</li>
        <li><strong>ConstitutionDAO:</strong> A famous experiment where an internet community formed a DAO and raised over $40 million in a few days in an attempt to buy a rare copy of the US Constitution at a Sotheby's auction.</li>
        <li><strong>MakerDAO:</strong> The organization responsible for managing the DAI stablecoin. Members vote on complex financial parameters like interest rates and accepted collateral types.</li>
      </ul>

      <h2 id="benefits">Benefits and Challenges</h2>
      <p><strong>Benefits:</strong></p>
      <ul>
        <li><strong>Global Talent:</strong> DAOs can hire and coordinate people from all over the world without dealing with traditional employment borders.</li>
        <li><strong>Transparency:</strong> Every action and financial transaction is public.</li>
        <li><strong>Alignment:</strong> Because members hold the token, their incentives are directly aligned with the success of the organization.</li>
      </ul>

      <p><strong>Challenges:</strong></p>
      <ul>
        <li><strong>Speed:</strong> Getting thousands of people to vote on every decision is slow and inefficient compared to a CEO making a quick call.</li>
        <li><strong>Voter Apathy:</strong> Many token holders just want the price to go up and don't actually participate in governance voting.</li>
        <li><strong>Security:</strong> If the smart contract has a bug, the entire treasury can be drained.</li>
        <li><strong>Legal Gray Area:</strong> The legal status of DAOs (who is liable if the DAO is sued?) is still unresolved in most jurisdictions.</li>
      </ul>

      <h2 id="future">Future of DAOs</h2>
      <p>
        To solve the speed issue, many DAOs are moving toward "Delegated Governance" (like a representative democracy), where token holders elect smaller "councils" to make day-to-day decisions, reserving full DAO votes only for major foundational changes. DAOs are expected to revolutionize how freelancers organize, how open-source software is funded, and how investment clubs operate.
      </p>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Can a DAO fire someone?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Yes. If a contributor is being paid from the treasury, a community member can submit a proposal to stop their payments. If the vote passes, the smart contract stops transferring funds to them.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Is a DAO a corporation?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Generally, no. In most places, DAOs are legally considered general partnerships, meaning all members could theoretically be personally liable for the DAO's actions. However, some jurisdictions (like Wyoming in the US) have created specific legal frameworks to wrap DAOs in Limited Liability Company (LLC) protections.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
