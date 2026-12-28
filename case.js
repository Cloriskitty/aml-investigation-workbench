// Fictional training fixtures only. These are observations, never scoring rules.
export const cases = [
 {
  id:'0248',name:'Investment scam',
  title:'Is someone else directing this transfer?',
  lead:'A 72-year-old customer describes an investment. A new online acquaintance supplied the wallet address.',
  amount:'0.08 BTC', date:'Jun 3 · 14:05 UTC', destination:'Wallet B',
  question:'Who introduced the investment, and how was the recipient verified?',
  customer:['“An investment.”','Support call','The customer says a new online acquaintance introduced the opportunity and shared a wallet address. The customer initiated the transfer.'],
  account:['First withdrawal','30-day ledger','The account received a deposit on June 2. The June 3 transfer is its first external withdrawal in the available month. Earlier history is unavailable.'],
  wallet:['A → B','Owner unknown','The ledger confirms the destination and amount. It cannot establish whether the acquaintance controls the wallet.'],
  comparison:'The customer initiated the transfer. That does not establish whether someone misled them. Neither age nor a new destination settles that question.',
  draft:'The customer described an investment proposed by an online acquaintance [03]. On June 3, the first recorded withdrawal in 30 days [04] sent 0.08 BTC to B, whose owner remains unverified [05].',
  review:'Possible elder financial exploitation · Separate the potential victim from the person directing payment. Record what is known about the introduction, amounts, any recovery and the response. Avoid attributing ownership without evidence.'
 },
 {
  id:'0249',name:'Self-custody',
  title:'Could this be an ordinary wallet transfer?',
  lead:'Another customer of the same age sends the same amount. This time there is a record of earlier transfers.',
  amount:'0.08 BTC', date:'Jun 3 · 14:05 UTC', destination:'Wallet D',
  question:'Which independent record could support the customer’s explanation?',
  customer:['“My own wallet.”','Support call','The customer describes moving funds into personal storage and says they selected the address themselves. This is a statement, not independent proof.'],
  account:['Two prior transfers','90-day ledger','The history shows two earlier withdrawals to D, on April 2 and May 3. No complaint is attached to either record.'],
  wallet:['C → D','Repeat address','The June 3 transfer of 0.08 BTC reached D. Reuse of the same address does not establish who controls it today.'],
  comparison:'Prior activity supports a routine explanation. Both the customer’s description and current control of D remain distinct questions.',
  draft:'The customer described a self-transfer [03]. April and May records show earlier withdrawals to D [04]. The June 3 transfer of 0.08 BTC reached D, but current control is unverified [05].',
  review:'Competing explanation · Record evidence consistent with an ordinary transfer alongside uncertainties. A reviewer must assess whether there is a basis for suspicion. Do not treat age as evidence of misconduct.'
 },
 {
  id:'0250',name:'Disputed access',
  title:'Who authorized the withdrawal?',
  lead:'A customer disputes a withdrawal. The support record and account history tell different parts of the story.',
  amount:'0.12 BTC', date:'Jul 9 · 10:20 UTC', destination:'Wallet F',
  question:'What can the support record establish about who controlled the account at the time?',
  customer:['“I didn’t send it.”','Dispute record','At 11:00 UTC on July 9 the customer reported an unfamiliar withdrawal. The complaint confirms a dispute, not the identity of the sender.'],
  account:['10:20 → 11:00','Event log','A withdrawal request was recorded at 10:20 UTC, forty minutes before the support call. The event log does not identify the person behind the session.'],
  wallet:['E → F','Recipient unknown','The ledger records 0.12 BTC sent to F. It supplies no verified link between the recipient and the account holder.'],
  comparison:'The dispute and ledger agree a withdrawal occurred. Neither establishes who authorized it. Keep the claimant and any unknown actor distinct.',
  draft:'At 11:00 UTC on July 9 the customer disputed a withdrawal [03]. The request was recorded at 10:20 UTC [04]. The ledger shows 0.12 BTC sent to F, with no verified recipient identity [05].',
  review:'Disputed authorization · Reconcile the reported and recorded times. Identify the source of the dispute and distinguish the unknown actor from the person reporting it. Mark unsupported attribution as unresolved.'
 }
]
export function build(c){
 return [
  ['Transfer','01 / Ledger',c.date+' · A transfer of '+c.amount+' to '+c.destination+' appears in the ledger.',c.amount,c.destination],
  ['Review queue','02 / Alert',c.question+' The simulated alert asks for review. It does not establish fraud.','1 open alert','Awaiting review'],
  ...['customer','account','wallet'].map((key,i)=>{
   const [fact,note,detail]=c[key]
   return [key[0].toUpperCase()+key.slice(1),'0'+(i+3)+' / '+note,detail,fact,note]
  }),
  ['Evidence','06 / Compare',c.comparison,'3 sources','1 open question'],
  ['Case draft','07 / Simulation',c.draft,'3 citations','Prewritten'],
  ['Human review','08 / U.S. SAR context',c.review,'U.S. SAR review','No auto-filing']
 ]
}
export const edges=[[0,1],[1,2],[1,3],[1,4],[2,5],[3,5],[4,5],[5,6],[6,7]]
export function advance(i){return Math.min(i+1,7)}
export function review(question){
 if(!question.trim()) throw Error('Enter a question first.')
 return {status:'Pending clarification',question:question.trim()}
}
