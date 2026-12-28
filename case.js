// Entirely invented. These are observations, never scoring rules.
export const evidence = [
 ['Transfer','01 / Ledger','A customer initiated a transfer of 0.08 BTC to a new destination.','0.08 BTC','New destination'],
 ['Review queue','02 / Alert','A simulated alert is waiting for review. An alert alone does not establish fraud.','1 open alert','Awaiting review'],
 ['Customer','03 / Interview','The customer, 72, says the transfer is an investment. Age alone cannot establish who made the decision.','“An investment.”','Customer statement'],
 ['Account','04 / History','This is the first external transfer in the available 30-day history. Earlier activity is unavailable.','30 days','1 external transfer'],
 ['Wallet','05 / Chain','The ledger confirms the destination address. It does not identify who controls that wallet.','A → B','Owner unknown'],
 ['Evidence','06 / Compare','The stated purpose and the transfer are documented. Independent control of the destination remains unverified.','3 sources','1 open question'],
 ['Case draft','07 / Draft','The customer described an investment [03]. This was the first external transfer in the available 30 days [04]. Wallet ownership is unknown [05].','3 citations','Draft only'],
 ['Human review','08 / Decision','What would you ask before deciding whether this customer is acting independently? Add a follow-up question below.','Review required','No auto-filing']
]
export const edges=[[0,1],[1,2],[1,3],[1,4],[2,5],[3,5],[4,5],[5,6],[6,7]]
export function advance(i){return Math.min(i+1,evidence.length-1)}
export function review(question){
 if(!question.trim()) throw Error('Enter a question first.')
 return {status:'Pending clarification',question:question.trim()}
}
