export const premiumModules = [
  {
    id: "blockchain",
    title: "Blockchain",
    icon: "Blocks",
    description: "The decentralized ledger technology powering the future of the internet.",
    concepts: ["What is Blockchain?", "How Blocks Work", "Transactions", "Consensus Mechanisms", "Decentralization", "Real-world Examples"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: "wallets",
    title: "Crypto Wallets",
    icon: "Wallet",
    description: "Your gateway to Web3. Securely store and manage your digital assets.",
    concepts: ["Hot Wallets", "Cold Wallets", "Seed Phrase", "Private Keys", "Security Tips", "Popular Wallet Examples"],
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "crypto",
    title: "Cryptocurrency",
    icon: "Coins",
    description: "Digital money transforming global finance and peer-to-peer transactions.",
    concepts: ["Bitcoin", "Ethereum", "Altcoins", "Stablecoins", "Smart Contracts", "Token Utility"],
    color: "from-amber-400 to-orange-500"
  },
  {
    id: "nfts",
    title: "NFTs",
    icon: "Image",
    description: "Verifiable digital ownership for art, gaming, and real-world assets.",
    concepts: ["NFT Basics", "Digital Ownership", "NFT Marketplaces", "Use Cases", "Gaming NFTs", "Creator Economy"],
    color: "from-emerald-400 to-teal-500"
  },
  {
    id: "defi",
    title: "DeFi",
    icon: "LineChart",
    description: "Decentralized Finance: open, permissionless banking for everyone.",
    concepts: ["Lending", "Borrowing", "Yield Farming", "Staking", "Liquidity Pools", "DEX Platforms"],
    color: "from-indigo-500 to-blue-600"
  },
  {
    id: "daos",
    title: "DAOs",
    icon: "Users",
    description: "Decentralized Autonomous Organizations: the future of community coordination.",
    concepts: ["Governance", "Voting Systems", "Treasury Management", "Community Ownership", "Real DAO Examples"],
    color: "from-rose-400 to-red-500"
  },
  {
    id: "security",
    title: "Web3 Security",
    icon: "ShieldAlert",
    description: "Essential practices to protect your assets from scams and exploits.",
    concepts: ["Seed Phrase Protection", "Scam Detection", "Phishing Prevention", "Hardware Wallets", "Smart Contract Verification", "2FA Security"],
    color: "from-red-500 to-rose-600"
  },
  {
    id: "beginner",
    title: "Beginner Guide",
    icon: "Compass",
    description: "Your step-by-step roadmap to safely navigating the Web3 ecosystem.",
    concepts: ["Create Wallet", "Buy Crypto", "Secure Assets", "Explore DeFi", "Join Communities", "Continue Learning"],
    color: "from-verse-blue to-verse-accent"
  }
];

export const roadmapSteps = [
  { step: 1, title: "Learn Blockchain", description: "Master the foundational technology.", id: "blockchain" },
  { step: 2, title: "Create Wallet", description: "Set up your secure Web3 identity.", id: "wallets" },
  { step: 3, title: "Buy Crypto", description: "Acquire your first digital assets.", id: "crypto" },
  { step: 4, title: "Explore NFTs", description: "Understand digital ownership.", id: "nfts" },
  { step: 5, title: "Use DeFi", description: "Interact with financial protocols.", id: "defi" },
  { step: 6, title: "Join DAOs", description: "Participate in decentralized governance.", id: "daos" },
  { step: 7, title: "Stay Secure", description: "Protect your wealth from scams.", id: "security" }
];

export const quizQuestions = [
  {
    question: "What is a blockchain?",
    options: ["A centralized database", "A decentralized, distributed ledger", "A type of cryptocurrency", "A hardware wallet"],
    answerIndex: 1
  },
  {
    question: "What should you NEVER do with your seed phrase?",
    options: ["Write it on paper", "Store it in a safe", "Share it on a website or app", "Memorize it"],
    answerIndex: 2
  },
  {
    question: "Which of the following is considered a 'Hot Wallet'?",
    options: ["A hardware device locked in a safe", "A paper wallet", "A software wallet connected to the internet", "A physical gold coin"],
    answerIndex: 2
  },
  {
    question: "What does NFT stand for?",
    options: ["Non-Fungible Token", "New Financial Technology", "Network File Transfer", "Non-Fiat Transaction"],
    answerIndex: 0
  },
  {
    question: "What is the main purpose of a Stablecoin?",
    options: ["To be highly volatile for trading", "To peg its value to a stable asset like the US Dollar", "To replace Bitcoin", "To be used only for NFTs"],
    answerIndex: 1
  },
  {
    question: "In DeFi, what does 'Staking' mean?",
    options: ["Buying crypto at a low price", "Locking up crypto to secure a network and earn rewards", "Selling crypto to fiat", "Hacking a smart contract"],
    answerIndex: 1
  },
  {
    question: "What does DAO stand for?",
    options: ["Digital Asset Offering", "Decentralized Anonymous Organization", "Decentralized Autonomous Organization", "Direct Access Option"],
    answerIndex: 2
  },
  {
    question: "Which cryptocurrency introduced smart contracts?",
    options: ["Bitcoin", "Dogecoin", "Litecoin", "Ethereum"],
    answerIndex: 3
  },
  {
    question: "What is the best way to secure your centralized exchange account?",
    options: ["Use SMS verification", "Use a weak password", "Use an Authenticator app (2FA)", "Share your password with a friend"],
    answerIndex: 2
  },
  {
    question: "What is a smart contract?",
    options: ["A legal document written by a lawyer", "A physical contract stored in a vault", "Self-executing code stored on the blockchain", "A wallet address"],
    answerIndex: 2
  }
];
