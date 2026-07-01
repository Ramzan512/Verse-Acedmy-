import GuideLayout from '../components/GuideLayout';
import { Image, CheckCircle, Paintbrush, Gamepad2, Ticket, Fingerprint } from 'lucide-react';

export default function NFTGuide() {
  const toc = [
    { id: "what-are-nfts", title: "What are NFTs?" },
    { id: "how-they-work", title: "How NFTs Work" },
    { id: "ownership", title: "NFT Ownership" },
    { id: "minting", title: "NFT Minting Process" },
    { id: "marketplaces", title: "NFT Marketplaces" },
    { id: "art", title: "NFT Art" },
    { id: "gaming", title: "Gaming NFTs" },
    { id: "utility", title: "Utility NFTs" },
    { id: "benefits-risks", title: "Benefits and Risks" },
    { id: "examples", title: "Real Examples" },
    { id: "faqs", title: "FAQs" }
  ];

  return (
    <GuideLayout
      title="The Complete NFT Guide"
      description="Beyond the hype and digital art: Understand the technology proving digital ownership in Web3."
      icon={<Image className="w-8 h-8" />}
      readTime="10 min read"
      category="Digital Assets"
      toc={toc}
    >
      <h2 id="what-are-nfts">What are NFTs?</h2>
      <p>
        NFT stands for <strong>Non-Fungible Token</strong>. To understand what that means, let's look at the word "fungible." A <em>fungible</em> asset is something that can be exchanged on a one-for-one basis because every unit is identical. A $10 bill is fungible—you can swap it for another $10 bill and have the exact same value. One Bitcoin is fungible with another Bitcoin.
      </p>
      <p>
        <strong>Non-fungible</strong> means the asset is completely unique and cannot be interchanged. The Mona Lisa is non-fungible. Your birth certificate is non-fungible. An NFT is a digital token recorded on a blockchain that represents ownership of a unique, non-interchangeable digital (or sometimes physical) item.
      </p>

      <h2 id="how-they-work">How NFTs Work</h2>
      <p>
        NFTs are created using smart contracts on blockchains, most commonly Ethereum (using the ERC-721 or ERC-1155 token standards). The smart contract code contains the unique identifier of the token and the address of the current owner. 
      </p>
      <p>
        Importantly, the blockchain usually doesn't store the actual image file (because storing large files on a blockchain is prohibitively expensive). Instead, the NFT contains a link (URI) that points to where the image is hosted, often on a decentralized storage network like IPFS.
      </p>

      <h2 id="ownership">NFT Ownership (The "Right-Click Save" Debate)</h2>
      <p>
        A common criticism of NFTs is: <em>"I can just right-click and save the image, so why pay for it?"</em>
      </p>
      <p>
        You can indeed take a photo of the Mona Lisa, print it out, and hang it on your wall. But you don't own the Mona Lisa, and you can't sell it to an art collector. An NFT provides <strong>provable cryptographic ownership</strong>. The blockchain acts as a public ledger proving exactly who owns the original asset. The value lies in the social consensus of the verifiable original, not the pixels themselves.
      </p>

      <div className="bg-verse-blue/5 border border-verse-blue/20 rounded-2xl p-6 my-8">
        <h4 className="flex items-center gap-2 font-display font-semibold text-slate-900 dark:text-white mb-2 mt-0">
          <Fingerprint className="w-5 h-5 text-verse-blue" />
          Key Concept: Provenance
        </h4>
        <p className="mb-0 text-slate-700 dark:text-slate-300">
          Because the blockchain is public, anyone can trace the history of an NFT back to its creator. You can prove beyond a shadow of a doubt that a piece of digital art was created by a specific artist, solving the digital forgery problem.
        </p>
      </div>

      <h2 id="minting">NFT Minting Process</h2>
      <p>
        <strong>Minting</strong> is the process of publishing your digital file onto a blockchain so it can be bought, sold, and traded. To mint an NFT, a creator connects their wallet to an NFT platform, uploads their file, fills out the details (name, description, traits), and pays a network gas fee to execute the smart contract that creates the token.
      </p>
      <p>
        Creators can also program <strong>royalties</strong> into the smart contract. This means every time the NFT is resold on the secondary market in the future, a percentage (e.g., 5%) automatically goes back to the original creator. This is revolutionary for digital artists.
      </p>

      <h2 id="marketplaces">NFT Marketplaces</h2>
      <p>
        Just as you use Amazon to buy physical goods, you use NFT Marketplaces to buy and sell NFTs. 
      </p>
      <ul>
        <li><strong>OpenSea:</strong> The largest and most popular marketplace for all types of NFTs.</li>
        <li><strong>Blur:</strong> A marketplace geared toward professional NFT traders with advanced analytics.</li>
        <li><strong>Magic Eden:</strong> The leading marketplace for the Solana blockchain.</li>
      </ul>

      <h2 id="art">Use Case 1: NFT Art & Collectibles</h2>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Paintbrush className="w-6 h-6 text-pink-500" /></div>
        <div>
          <p className="mt-0">
            This is the most well-known use case. Digital artists finally have a way to monetize their work. Projects like CryptoPunks and Bored Ape Yacht Club created 10,000 unique avatars that act as digital collectibles, status symbols, and membership passes to exclusive communities.
          </p>
        </div>
      </div>

      <h2 id="gaming">Use Case 2: Gaming NFTs</h2>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Gamepad2 className="w-6 h-6 text-green-500" /></div>
        <div>
          <p className="mt-0">
            In traditional video games (like Fortnite), you buy skins, but the game studio owns them. If they ban you, you lose your items. With Web3 gaming, in-game items (swords, land, characters) are minted as NFTs. You truly own them, and you can sell them for real money on an open marketplace when you stop playing the game.
          </p>
        </div>
      </div>

      <h2 id="utility">Use Case 3: Utility & Memberships</h2>
      <div className="flex items-start gap-4 my-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-1"><Ticket className="w-6 h-6 text-orange-500" /></div>
        <div>
          <p className="mt-0">
            NFTs are increasingly being used as access passes. A musician might release 1,000 NFTs that act as lifetime VIP tickets to their concerts. Or, a SaaS company might sell software licenses as NFTs, allowing users to resell the license if they no longer need the software.
          </p>
        </div>
      </div>

      <h2 id="benefits-risks">Benefits and Risks</h2>
      <p>
        <strong>Benefits:</strong> True digital ownership, secondary royalties for creators, provable authenticity, and the ability to transfer assets across different platforms without a middleman.
      </p>
      <p>
        <strong>Risks:</strong> Highly speculative and illiquid markets (it's hard to sell if nobody wants to buy), environmental concerns (though largely resolved by Ethereum's switch to Proof of Stake), and high prevalence of scams, phishing links, and plagiarized art.
      </p>

      <h2 id="examples">Real Examples</h2>
      <ul>
        <li><strong>Beeple's "Everydays":</strong> A digital collage that sold for $69 million at Christie's auction house, putting NFTs in the mainstream spotlight.</li>
        <li><strong>Nike (RTFKT):</strong> Nike sells digital sneakers as NFTs that can be worn by avatars in the metaverse, and sometimes redeemed for physical shoes.</li>
        <li><strong>Ticketmaster:</strong> Exploring NFTs to issue event tickets, preventing scalping and fraud while allowing event organizers to collect royalties on secondary ticket sales.</li>
      </ul>

      <h2 id="faqs">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8">
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Can an NFT be copied?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">The image associated with an NFT can be copied, but the token itself (the receipt of ownership on the blockchain) cannot be copied, duplicated, or forged.</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h4 className="font-semibold text-lg mb-2 mt-0">Do NFTs give me copyright ownership?</h4>
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-0">Usually, no. Buying an NFT is like buying a physical painting. You own that specific copy, but the artist retains the copyright and the right to make merchandise. However, some NFT projects (like Bored Apes) explicitly transfer commercial rights to the token holder.</p>
        </div>
      </div>
    </GuideLayout>
  );
}
