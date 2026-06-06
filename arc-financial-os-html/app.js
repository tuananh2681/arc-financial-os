// --- STATE & CONFIG ---
const ARC_TESTNET_CHAIN_ID = '0x4cece2'; // 5042002
const ARC_TESTNET_PARAMS = {
    chainId: ARC_TESTNET_CHAIN_ID,
    chainName: 'Arc Testnet',
    nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
    rpcUrls: ['https://rpc.testnet.arc.network'],
    blockExplorerUrls: ['https://testnet.arcscan.app']
};

let userAddress = null;
let provider = null;
let signer = null;

// Financial OS State
let fiidScore = 0;
let vaultBalance = 0;
let activities = [];

// --- DOM ELEMENTS ---
const btnConnect = document.getElementById('btn-connect');
const viewDisconnected = document.getElementById('view-disconnected');
const viewConnected = document.getElementById('view-connected');
const walletInfo = document.getElementById('wallet-info');
const walletAddress = document.getElementById('wallet-address');
const fiidBadge = document.getElementById('fiid-badge');
const fiidScoreEl = document.getElementById('fiid-score');
const fiidLabelEl = document.getElementById('fiid-label');
const factoryLocked = document.getElementById('factory-locked');

// --- WEB3 CONNECTION ---
async function connectWallet() {
    if (!window.ethereum) {
        alert("MetaMask or a Web3 wallet is not installed.");
        return;
    }

    try {
        btnConnect.innerText = "Connecting...";
        provider = new ethers.BrowserProvider(window.ethereum);
        
        // Request account
        const accounts = await provider.send("eth_requestAccounts", []);
        userAddress = accounts[0];
        signer = await provider.getSigner();

        // Switch Network
        const network = await provider.getNetwork();
        if (network.chainId !== 5042002n) {
            try {
                await provider.send('wallet_switchEthereumChain', [{ chainId: ARC_TESTNET_CHAIN_ID }]);
            } catch (switchError) {
                if (switchError.code === 4902) {
                    await provider.send('wallet_addEthereumChain', [ARC_TESTNET_PARAMS]);
                } else {
                    throw switchError;
                }
            }
        }

        // Update UI
        walletAddress.innerText = `${userAddress.slice(0,6)}...${userAddress.slice(-4)}`;
        
        btnConnect.classList.add('hidden');
        walletInfo.classList.remove('hidden');
        walletInfo.classList.add('flex');
        fiidBadge.classList.remove('hidden');
        fiidBadge.classList.add('flex');
        
        viewDisconnected.classList.add('hidden');
        viewConnected.classList.remove('hidden');

        // Add login activity
        addActivity('System', 'Connected to Arc Testnet', '🟢');

    } catch (e) {
        console.error(e);
        alert("Failed to connect.");
        btnConnect.innerText = "Connect Wallet";
    }
}

btnConnect.addEventListener('click', connectWallet);

// --- FI-ID ENGINE ---
function updateFIID(points) {
    fiidScore = Math.min(100, fiidScore + points);
    fiidScoreEl.innerText = `${fiidScore} / 100`;

    let label = 'Beginner';
    if (fiidScore >= 20) label = 'Active User';
    if (fiidScore >= 50) label = 'Builder';
    if (fiidScore >= 80) label = 'Power User';

    fiidLabelEl.innerText = label;

    // Check Factory Lock
    if (fiidScore >= 20) {
        factoryLocked.classList.add('hidden');
    }
}

// --- ACTIVITY FEED ---
const feedContainer = document.getElementById('activity-feed');
const emptyActivity = document.getElementById('empty-activity');

function addActivity(title, description, icon) {
    if (emptyActivity) emptyActivity.style.display = 'none';

    const time = new Date().toLocaleTimeString();
    const html = `
        <div class="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10 animate-slide-down">
            <div class="mt-0.5 bg-black/40 p-1.5 rounded-md text-sm">${icon}</div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-semibold text-white">${title}</p>
                <p class="text-sm text-gray-300">${description}</p>
                <p class="text-xs text-gray-500 mt-1">${time}</p>
            </div>
        </div>
    `;
    feedContainer.insertAdjacentHTML('afterbegin', html);
}

// --- VAULT LOGIC ---
const btnDeposit = document.getElementById('btn-deposit');
const btnWithdraw = document.getElementById('btn-withdraw');
const vaultAmountInput = document.getElementById('vault-amount');
const vaultBalanceEl = document.getElementById('vault-balance');
let currentMode = 'SAVE';

document.getElementById('btn-mode-save').addEventListener('click', (e) => {
    currentMode = 'SAVE';
    e.target.classList.add('bg-arc-primary', 'text-white');
    e.target.classList.remove('text-gray-400');
    document.getElementById('btn-mode-risk').classList.remove('bg-red-500/80', 'text-white');
    document.getElementById('btn-mode-risk').classList.add('text-gray-400');
});

document.getElementById('btn-mode-risk').addEventListener('click', (e) => {
    currentMode = 'RISK';
    e.target.classList.add('bg-red-500/80', 'text-white');
    e.target.classList.remove('text-gray-400');
    document.getElementById('btn-mode-save').classList.remove('bg-arc-primary', 'text-white');
    document.getElementById('btn-mode-save').classList.add('text-gray-400');
});

btnDeposit.addEventListener('click', async () => {
    const amt = parseFloat(vaultAmountInput.value);
    if (!amt || amt <= 0) return;
    
    // Simulate transaction delay
    btnDeposit.innerText = "Processing...";
    await new Promise(r => setTimeout(r, 1000));
    
    vaultBalance += amt;
    vaultBalanceEl.innerText = vaultBalance.toFixed(2);
    vaultAmountInput.value = '';
    btnDeposit.innerText = "Deposit";

    updateFIID(5); // Reward points
    addActivity('Vault Deposit', `Deposited ${amt} USDC (${currentMode} mode)`, '📥');
});

btnWithdraw.addEventListener('click', async () => {
    const amt = parseFloat(vaultAmountInput.value);
    if (!amt || amt <= 0 || amt > vaultBalance) return alert('Invalid amount or insufficient balance');
    
    btnWithdraw.innerText = "Processing...";
    await new Promise(r => setTimeout(r, 1000));
    
    vaultBalance -= amt;
    vaultBalanceEl.innerText = vaultBalance.toFixed(2);
    vaultAmountInput.value = '';
    btnWithdraw.innerText = "Withdraw";

    updateFIID(2);
    addActivity('Vault Withdrawal', `Withdrew ${amt} USDC`, '📤');
});

// --- TOKEN FACTORY LOGIC ---
const btnDeploy = document.getElementById('btn-deploy');
const tName = document.getElementById('token-name');
const tSymbol = document.getElementById('token-symbol');
const tSupply = document.getElementById('token-supply');

btnDeploy.addEventListener('click', async () => {
    if (!tName.value || !tSymbol.value || !tSupply.value) return;

    btnDeploy.innerText = "Deploying Contract...";
    await new Promise(r => setTimeout(r, 1500));

    addActivity('Token Deployed', `Created ${tName.value} (${tSymbol.value}) with supply ${tSupply.value}`, '⚙️');
    updateFIID(10); // Big reward for building
    
    tName.value = '';
    tSymbol.value = '';
    tSupply.value = '';
    btnDeploy.innerText = "Deploy ERC-20 Token";
});
