import { readFile, writeFile } from 'node:fs/promises';

const here = new URL('./', import.meta.url);
const base = 'https://daycoin.io99.xyz';
const config = JSON.parse(await readFile(new URL('whitepaper.config.json', here), 'utf8'));
const index = `# DayCoin · One Coin One Day

> DayCoin is a public monetary experiment in continuous issuance and fairer access. DC1 uses ETH-backed address eligibility on Ethereum; DC2 uses established GitHub accounts for initial eligibility on Arbitrum One. Neither verifies unique natural persons or promises investment returns.

The current homepage is DC2. The v0.3 whitepaper (October 2026) and manifesto are historical research documents primarily about DC1; their DC2 proposals are not the current deployed DC2 rules.

## Current protocol
- [DC2 homepage](${base}/dc2/): Current eligibility, registration, wallet access, contract and public statistics (Chinese).
- [DC1 homepage](${base}/dc1/): Ethereum Mainnet deposit, claim and withdrawal (English).
- [DC1 中文](${base}/zh/): Chinese DC1 interface.
- [Complete project text](${base}/llms-full.txt): Current DC2/DC1 overview and full original bilingual whitepaper and manifesto.
- [Source repository](https://github.com/picasso250/daycoin): Public code and research documents.

## Whitepaper and manifesto
- [Whitepaper v0.3 (English)](${base}/whitepaper): DC1 rules, evidence, hypotheses and limitations.
- [白皮书 v0.3（中文）](${base}/zh/whitepaper): Original Chinese edition.
- [Manifesto (English)](${base}/manifesto): Project principles and goals.
- [宣言（中文）](${base}/zh/manifesto): Original Chinese edition.

## Optional
- [DC2 contract on Arbiscan](https://arbiscan.io/address/0xD891dc80535e885E5893B8139902F90F6aBA086b#code): Deployed Arbitrum One contract.
- [DC1 contract on Etherscan](https://etherscan.io/address/0x5473aac7ed5c5b14c4E7e2c8a8844f8e3FC92715#code): Deployed Ethereum contract.
- [Whitepaper PDF (English)](${base}/whitepaper.pdf): Printable edition.
- [白皮书 PDF（中文）](${base}/zh/whitepaper.pdf): Printable Chinese edition.
`;

const dc2 = `# Current protocol overview / 当前协议概览

Source: ${base}/dc2/ and ${base}/dc1/. This overview reflects the current public website; the original documents below retain their publication dates and historical wording.

## DC2 — Arbitrum One (chain ID 42161)
- Contract: 0xD891dc80535e885E5893B8139902F90F6aBA086b
- Initial GitHub eligibility requires all four: account age at least 7 years; at least 10 stars in total across owned non-fork repositories; at least 10 merged PRs to third-party repositories; at least 10 followers.
- GitHub public records are imperfect: independent stars are not verified, observed repository/PR data may be incomplete, and an account is not a unique natural person.
- Qualified users register their wallet, pay their own Arbitrum One gas, and permanently publicly associate their GitHub ID and wallet. The association cannot be deleted or migrated.
- Once registered, eligibility is permanent; no periodic re-verification or administrator revocation of registered eligibility. Each registered identity accrues 1 DC2 per 86,400 seconds; Claim mints accrued rewards. Registered wallets can view balances and claim without GitHub OAuth.
- Public statistics distinguish registered identities, daily accrual, minted totalSupply, and accrued but unclaimed rewards. Accrual is not circulating supply. See the live page for current values.
- This is an eligibility research experiment, not a promise of airdrops, trading, investment returns or conversion of DC1.

## DC2 中文
- Arbitrum One（Chain ID 42161），合约 0xD891dc80535e885E5893B8139902F90F6aBA086b。
- 首次登记四项同时满足：GitHub 账户满 7 年、自有非 Fork 仓库累计至少 10 Star、第三方仓库至少 10 个已合并 PR、至少 10 Followers。
- GitHub 公开数据可能不完整，Star 独立性未核实，账户不等于唯一自然人。
- 通过后自行连接钱包登记并支付 Gas。GitHub ID 与钱包永久公开关联，不可删除或迁移。登记后资格永久有效，无需周期复验或管理员批准续期，每 86400 秒累计 1 DC2，通过 Claim 铸造；已登记钱包无需 GitHub 登录即可领取。
- 统计区分已登记身份、每日累计速度、已铸造供应量与未领取累计额。实时数据以链上为准，不承诺空投、交易、投资回报或 DC1 兑换。

## DC1 — Ethereum Mainnet (chain ID 1)
- Contract: 0x5473aac7ed5c5b14c4E7e2c8a8844f8e3FC92715
- Eligible ETH-backed addresses accrue one DC1 per 86,400 eligible seconds; initial threshold 0.1 ETH, rising by 0.1 ETH every 1,000 days. Address eligibility is not personhood.
- Every Deposit resets accrual and forfeits unclaimed rewards; Withdraw returns recorded ETH principal but forfeits unclaimed rewards. Claim first. A contract wallet unable to receive ETH can fail to withdraw.
- No owner, proxy upgrade, admin mint or admin pause. Not independently security-audited or guaranteed to have value.
- Standard bridged DC1 on Arbitrum One: 0xDa7f5A3e68145Ad5125216d40D58729bEF5275f7; not an independent issuer. DC1 and DC2 are distinct assets.

## DC1 中文
- Ethereum Mainnet（Chain ID 1），合约 0x5473aac7ed5c5b14c4E7e2c8a8844f8e3FC92715。
- 每个符合 ETH 存入门槛的地址每 86400 个合格秒累计 1 DC1。初始门槛 0.1 ETH，每 1000 天增加 0.1 ETH。地址不等于自然人。
- 每次 Deposit 重置累计并放弃未领取奖励；Withdraw 退回记录中的 ETH 本金，但放弃未领取奖励。请先 Claim。不能接收 ETH 的合约钱包可能无法提款。
- 无 owner、代理升级、管理员铸币或暂停。未经过独立安全审计，不保证价值。
- Arbitrum One 桥接 DC1：0xDa7f5A3e68145Ad5125216d40D58729bEF5275f7，不是独立发行方。DC1 和 DC2 是不同资产。

# Original public documents / 公开原文

The following complete Markdown documents are reproduced from the same sources used to build the public website. Their dated statements are retained unchanged; use the current overview above and deployed contracts for current protocol status. Relative source links refer to the public repository.
`;
const documents = [
  ['Whitepaper v0.3 — English', config.sources.en, '/whitepaper'],
  ['白皮书 v0.3 — 中文', config.sources['zh-CN'], '/zh/whitepaper'],
  ['Manifesto — English', config.manifestos.en, '/manifesto'],
  ['宣言 — 中文', config.manifestos['zh-CN'], '/zh/manifesto'],
];
const full = [dc2];
for (const [title, path, route] of documents) {
  const original = await readFile(new URL(path, here), 'utf8');
  full.push(`\n---\n\n# ${title}\n\nSource: ${base}${route}\n\n${original.trim()}\n`);
}
const routes = ['/dc2/', '/dc1/', '/zh/', '/whitepaper', '/zh/whitepaper', '/manifesto', '/zh/manifesto', '/whitepaper.pdf', '/zh/whitepaper.pdf'];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(route => `  <url><loc>${base}${route}</loc></url>`).join('\n') + '\n</urlset>\n';
for (const [name, content] of [['llms.txt', index], ['llms-full.txt', full.join('\n')], ['sitemap.xml', sitemap]]) {
  await writeFile(new URL('dist/' + name, here), content, 'utf8');
  console.log(name + ': ' + Buffer.byteLength(content) + ' bytes');
}
