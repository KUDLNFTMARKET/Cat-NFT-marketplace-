import { ethers } from "hardhat";
import "dotenv/config";

async function main() {
  const usdt = process.env.USDT_TESTNET_ADDRESS;
  const treasury = process.env.MARKETPLACE_TREASURY_ADDRESS;
  if (!usdt || !ethers.isAddress(usdt)) throw new Error("Set a verified USDT_TESTNET_ADDRESS in .env");
  if (!treasury || !ethers.isAddress(treasury)) throw new Error("Set MARKETPLACE_TREASURY_ADDRESS in .env");
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address, "to chain", (await ethers.provider.getNetwork()).chainId);
  const Factory = await ethers.getContractFactory("CatMarketplace");
  const contract = await Factory.deploy(usdt, treasury);
  await contract.waitForDeployment();
  console.log("CatMarketplace:", await contract.getAddress());
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
