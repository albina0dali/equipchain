# EquipChain

**A blockchain-powered equipment rental application built for the Ethereum Sepolia test network.** EquipChain provides an on-chain equipment catalog and rental workflow for renters and equipment administrators.

## Features

- Browse, search, and filter equipment from the on-chain catalog.
- Connect a MetaMask wallet to reserve available equipment for **1–14 days** using ECT test tokens as a refundable deposit.
- View your reservations and active rentals, due dates, and estimated late fees; cancel a reservation before the equipment is issued.
- Generate and print QR labels that link to individual equipment items.
- Give the contract owner tools to register equipment individually or in bulk, confirm handover, and confirm returns with an optional damage fine.
- Claim test ECT tokens from the in-app faucet (subject to its on-chain cooldown).

## Run locally

The frontend is a static site; there is no build step or package installation.

1. Clone this repository and open its directory.
2. Start a local HTTP server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser.
4. Install or enable MetaMask and select **Sepolia** to make transactions. The catalog can be browsed without connecting a wallet; renting and administration require a connected wallet. Transactions also require Sepolia ETH for gas.

The page loads ethers.js and the QR-code generator from jsDelivr, so an internet connection is required. The application interface is currently in Kazakh; this README is in English.

## Network and contracts

The frontend is configured in `app.js` for **Ethereum Sepolia** (chain ID `11155111`). These are the contract addresses currently configured in the repository:

| Contract | Address |
| --- | --- |
| ECT token | [`0xB850461497D90f6cB971EA15d3a0af5f2f183f5C`](https://sepolia.etherscan.io/address/0xB850461497D90f6cB971EA15d3a0af5f2f183f5C) |
| EquipChain | [`0x4FC90905ACbb2Ec0415Db9eFB93CdfaC9d419AC9`](https://sepolia.etherscan.io/address/0x4FC90905ACbb2Ec0415Db9eFB93CdfaC9d419AC9) |

To point the frontend at compatible deployments, update the addresses and, if necessary, the network settings and ABIs in the `CONFIG` object at the top of `app.js`. The application uses a public Sepolia RPC endpoint for read-only access.

## Bulk equipment format

In the administrator panel, enter one item per line using this semicolon-separated format:

```text
Name; Category; Inventory number; Deposit in ECT
```

For example:

```text
Projector; Audio-visual; LAB-021; 50
```

The connected contract owner must approve each on-chain registration in the wallet. Rows with an existing inventory number or invalid fields are skipped by the application.

## Project structure

- `index.html` — application markup and CDN-loaded libraries.
- `app.js` — Sepolia configuration, contract ABIs, wallet integration, and application logic.
- `photos/` — equipment image assets.

EquipChain is configured for a test network. ECT is used for testing; do not treat the application or its contracts as a production rental or payment system.
