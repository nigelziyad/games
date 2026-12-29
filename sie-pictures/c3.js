/* SECTION 3: trading, customer accounts and prohibited activities */
ch('orders','trade','Placing an order','Market, limit, stop, and what they wait for','floor','target',[
['A **market order** says: get it done now, whatever the price.',['one','phone','Market: speed']],
['A **limit order** says: only at this price or better. It may never fill.',['one','lock','Limit: price']],
['A **stop order** is a trip wire. When the price touches it, it becomes a market order.',['one','bomb','Stop: a trigger']],
['A **stop-limit** is a trip wire that turns into a limit order. You control the price, but it might not fill.',['pair','bomb','Triggered','lock','Then a limit','+']],
{sort:'Market or limit?',L:'Market order',R:'Limit order',items:[['Fills right away',0],['Might never fill',1],['You control the price',1],['You take the price that’s there',0]],x:'Market is about speed. Limit is about price.'},
['Where does each one wait? **Buy limits** and **sell stops** sit below the price. Remember **BLiSS**.',['bliss','cd']],
['Sell limits and buy stops sit above.',['bliss','ab']],
{q:'You own a stock at 60 and want out if it falls to 55. You place a:',a:['Sell stop at 55','Sell limit at 55','Buy stop at 55','Buy limit at 55'],x:'A sell stop waits below the market and triggers if the price drops to it.'},
{sort:'Above or below today’s price?',L:'Below',R:'Above',items:[['Buy limit',0],['Sell stop',0],['Sell limit',1],['Buy stop',1]],x:'BLiSS: buy limits and sell stops are below.'},
['How long does it live? **Day** orders die at the close. **Good ’til canceled** stays open.',['pair','clock','Day','cal','GTC','vs']],
['**Fill or kill**: all of it now, or cancel. **Immediate or cancel**: take what you can, cancel the rest. **All or none**: all of it, but it can wait.',['stack',[['Fill or kill','All, now','target'],['Immediate or cancel','Some, now','runner'],['All or none','All, can wait','hour']],-1]],
['If the rep suggested the trade, it’s **solicited**. If it was your idea, it’s **unsolicited**. The ticket has to say which.',['pair','rep','Solicited','p1','Unsolicited','vs']],
['**Bullish** means you think it’s going up. **Bearish** means down.',['pair','bull','Bullish: up','bear','Bearish: down','vs']],
{q:'A customer places an order to sell 100 shares at 42 or better. The stock is at 40. This is a:',a:['Sell limit order','Sell stop order','Market order','Stop-limit order'],x:'“Or better” means limit, and sell limits wait above the price.'},
{q:'A sell stop at 30 triggers during a crash. The next trade is at 26. You get about:',a:['26','30','Nothing, it cancels','34'],x:'Once triggered it’s a market order, so you take the next price.'}
],['Market = speed. Limit = price. Stop = trigger.','BLiSS: buy limits and sell stops sit below.','A triggered stop is a market order.','Solicited = the rep’s idea.']);

ch('paid','trade','Prices and who gets paid','Bids, asks, commissions and markups','market','coins',[
['Every stock has two prices. You **buy at the ask** and **sell at the bid**. The gap is the **spread**.',['stack',[['Ask','You buy at 20.05','bag'],['Spread','0.05','scale'],['Bid','You sell at 20.00','cash']],-1],'Bid and ask are the dealer’s side: the bid is what the dealer pays you.'],
{q:'A stock is 20.00 bid, 20.05 ask. A customer’s market order to buy costs about:',a:['20.05','20.00','19.95','20.10'],x:'Customers buy at the higher price, the ask.'},
['An **agent** finds the other side and charges a **commission**. A **principal** sells from its own shelf at a **markup**.',['pair','p2','Agent: commission','vault','Principal: markup','vs']],
['It can’t be both on one trade, and your confirmation has to say which.',['page','Confirm','Agent or principal']],
{sort:'Agent or principal?',L:'Agent',R:'Principal',items:[['Charges a commission',0],['Sells from its own shelf',1],['Finds a buyer for you',0],['Charges a markup',1]],x:'Agent and commission. Principal and markup.'},
['A **net** price already has the markup inside. There’s no separate commission.',['one','ptag','Net price: all in',['coins','bag']]],
['Every firm has to seek **best execution**: the best price reasonably available for you.',['one','trophy','Best execution',['tape','clock']]],
['Adding a middleman who doesn’t help the price is **interpositioning**. It isn’t allowed.',['chain',[['p1','You'],['sly','Extra middleman'],['trader','Market maker']],1]],
['The **5% policy** is a guide to fair charges, not a cap. A tough trade can cost more. An easy one should cost less.',['num','5%','A guide, not a cap','scale'],'What counts: how hard the trade was, the price, the size and the service.'],
['The 5% guide doesn’t cover things sold with a **prospectus**, like mutual funds and new issues.',['pair','scale','5% guide','basket','Funds, IPOs','no']],
{q:'A customer pays a 5% commission on a simple trade in a very active stock. That charge is:',a:['Possibly too high, since the trade was easy','Always fine at 5%','Illegal, since it’s over 3%','Fine because it was disclosed'],x:'5% is a guide. Easy trades should cost less.'},
['A dealer’s quote is a promise for at least **100 shares**. Walking away from it is **backing away**.',['num','100','Shares, at the quoted price','shake']],
['A quote can’t be fake either. If you show a price, you have to mean it.',['one','mega','Mean your quote',['tape','mask']],'Show it in two places and the prices have to match. Chopping one order into many to earn extra fees is out too.'],
{q:'A firm sells you bonds from its own inventory. It’s acting as:',a:['A principal, with a markup','An agent, with a commission','Both at once','An adviser, with a fee'],x:'Its own shelf means principal.'}
],['Buy at the ask, sell at the bid.','Agent: commission. Principal: markup. Never both.','Best execution, and no useless middlemen.','5% is a guide, not a cap.']);

ch('short-settle','trade','Short sales and settlement','Borrowed shares, and when money changes hands','bank','bear',[
['**Long** means you own it and want it to rise.',['line','up','Long']],
['**Short** means you borrowed it, sold it, and want it to fall so you can buy it back cheaper.',['steps',['Borrow','Sell high','Buy low','Return'],3],'While you’re short, you owe the lender any dividends the stock pays.'],
{q:'You short 100 shares at $40 and buy them back at $30. You:',a:['Made $1,000','Lost $1,000','Made $3,000','Broke even'],x:'Sold at 40, bought at 30: $10 a share on 100 shares.'},
['If it rises instead, there’s no limit to the loss. Short sales need a **margin account**.',['line','up','Short seller’s nightmare']],
['The firm must **locate** shares to borrow first (Regulation SHO). Skipping that is **naked** shorting.',['one','lens','Locate the shares']],
['Protect a long with a put or a sell stop. Protect a short with a **call** or a **buy stop**.',['pair','umb','Long: buy a put','shield','Short: buy a call','']],
{q:'A customer is short at 30 and wants protection if it rises. Best order?',a:['Buy stop above the price','Sell stop below the price','Buy limit below the price','Sell limit above the price'],x:'A buy stop closes the short if the price climbs.'},
['Trades don’t finish the same day. Money and shares swap one business day later: **T+1**. Older books say T+2.',['steps',['Trade: Monday','Settle: Tuesday'],1],'Stocks, bonds, munis, Treasuries, ETFs and options all settle T+1. A cash trade settles the same day.'],
['Under **Regulation T**, a customer has until T+3 to pay.',['steps',['Trade','T+1 settle','T+2','T+3 pay by'],3]],
['No payment? The firm sells the position and **freezes** the account for **90 days**. You need the cash up front until then.',['cal','90','days','Frozen']],
{sort:'Friday trade. True or false?',L:'True',R:'False',items:[['It settles Monday',0],['It settles Saturday',1],['Payment is due by Wednesday',0],['It settles the same day',1]],x:'Only business days count.'},
['Almost everything is **book entry** now: a line on a computer. Paper certificates are rare, and have to be signed to be delivered.',['pair','laptop','Book entry','page2','Paper','vs'],'The signature needs a medallion guarantee from a bank or broker.'],
{q:'A customer buys stock on Wednesday. Settlement is:',a:['Thursday','Wednesday','Friday','Monday'],x:'Trade date plus one business day.'}
],['Short = borrowed. Unlimited loss, margin account.','T+1 settlement. Pay by T+3.','Don’t pay and you’re frozen for 90 days.','Protect a short with a call or a buy stop.']);

{const D=['Declare','Ex-date','Record','Payable'];
ch('dividends','trade','Dividends','Four dates and one trap','bank','cal',[
['A **dividend** is a company sharing its profit. Usually it’s cash. Sometimes it’s more shares.',['pair','cash','Cash','pie','Shares','or']],
['A dividend has four dates. Remember **DERP**. First the board **declares** it.',['steps',D,0]],
['Buy on or after the **ex-date** and you don’t get it.',['steps',D,1]],
['On the **record date** the company checks its list. With T+1, it’s the **same day** as the ex-date.',['steps',D,2]],
['On the **payable date** the money shows up.',['steps',D,3]],
{order:'Put the dividend dates in order. Think DERP.',items:['Declaration','Ex-dividend','Record','Payable'],x:'Declare, ex, record, pay.'},
{q:'The record date is Thursday. What’s the last day to buy and still get the dividend?',a:['Wednesday','Tuesday','Thursday','Friday'],x:'You need the trade to settle by Thursday, so buy one business day before.'},
['On the ex-date the price opens lower by about the dividend. So buying just to grab it gains nothing.',['bars',[['Day before',20,'$20.00'],['Ex-date',19.5,'$19.50']],1],'Open orders below the price, buy limits and sell stops, are lowered by the dividend too.'],
['Pushing a client to buy just for the dividend is **selling dividends**. It’s prohibited.',['one','sly','Selling dividends',['cal','coin']]],
['Who sets the ex-date? For listed stocks, the exchange. For mutual funds, the fund’s board.',['pair','bell','Stocks: exchange','basket','Funds: the board','']],
['Got the wrong person’s dividend? Whoever bought before the ex-date can claim it with a **due bill**.',['flow','p2','Seller','p1','Buyer','mail','Due bill','cash','The dividend']],
{q:'A stock closes at $50.00. Tomorrow it goes ex-dividend by 40 cents. It should open near:',a:['$49.60','$50.40','$50.00','$49.00'],x:'It drops by about the dividend.'},
{q:'Who gets the dividend if you buy on the ex-date?',a:['The seller','You','You split it','Nobody'],x:'Ex means without.'}
],['DERP: declare, ex, record, pay.','Ex-date = record date.','Buy the business day before the ex-date to get it.','The price drops by about the dividend.']);}

ch('returns','trade','Measuring returns','What you made, as a percent','office','chart',[
['**Total return** counts everything: income plus the change in price. Buy at $40, collect $1.20, sell at $44.',['num','$5.20 ÷ $40','= 13%','trophy']],
['**Dividend yield** only counts the income. If the dividend is quarterly, multiply by 4 first.',['num','$2 ÷ $50','= 4%','coins']],
{q:'A $40 stock pays 50 cents every quarter. Its dividend yield is:',a:['5%','1.25%','2%','4%'],x:'50 cents × 4 = $2 a year. $2 ÷ $40 = 5%.'},
{q:'You buy at $50, collect $2 in dividends and sell at $53. Your total return is:',a:['10%','6%','4%','5%'],x:'$2 + $3 = $5. $5 ÷ $50 = 10%.'},
['An **unrealized** gain is on paper, with no tax yet. Sell, and it’s **realized**.',['pair','bubble','Unrealized','cash','Realized','then']],
['**Real return** is what’s left after inflation. Earn 7% while prices rise 3%, and you’re really up about 4%.',['bars',[['Earned',7,'7%'],['Inflation',3,'3%'],['Real',4,'4%']],2]],
{lab:'infl',t:'You earn 5% a year. Drag inflation and see what your money can really buy.'},
['The **risk-free** rate is what a short T-bill pays. Anything riskier should pay more than that.',['pair','city','T-bill: base','rocket','Stocks: more','']],
['A **return of capital** is your own money coming back. It isn’t profit, and it lowers your cost basis.',['flow','factory','Company','p1','You','cash','Your own money']],
['Compare with a **benchmark**. The S&P 500 is large companies by size. The Dow is 30 companies by price. The Russell 2000 is small ones.',['stack',[['S&P 500','Large, by size','tower'],['Dow','30, by price','ptag'],['Russell 2000','Small','shop']],0]],
['Pick a fair one. Judge a small-company fund against small companies, not against the Dow.',['pair','shop','Small-cap fund','shop','Russell 2000','=']],
['**Beta** says how wild a stock is next to the market. The market is 1. A beta of 1.5 swings half again as much.',['gauge',.75,'Beta of 1.5','Calm','Wild']],
{q:'The market rises 10%. A stock with a beta of 1.5 would be expected to rise about:',a:['15%','10%','1.5%','5%'],x:'1.5 × 10% = 15%. It works the same way going down.'}
],['Total return = (income + price change) ÷ starting price.','Quarterly dividend: × 4 first.','Real return = return − inflation.','The market’s beta is 1.']);

ch('taxes','trade','Taxes on investments','What you keep','office','folder',[
['One year or less is **short-term**, taxed like a paycheck. **More** than one year is long-term, at a lower rate.',['bars',[['1 year or less',7,'Higher tax'],['Over 1 year',4,'Lower tax']],1]],
{q:'You buy stock on March 1 and sell it at a profit on March 1 the next year. The gain is:',a:['Short-term','Long-term','Tax-free','Ordinary dividend income'],x:'Exactly one year isn’t more than one year. One day later, it’s long-term.'},
['**Cost basis** is what you paid, commissions included. Your gain is the sale minus the basis.',['num','$5,000 − $4,000','= $1,000 gain','cash']],
['Losses cancel gains first. Then up to **$3,000** a year of other income. The rest carries forward.',['num','$3,000','A year','folder']],
{q:'A customer has $2,000 in gains and $8,000 in losses. How much can come off other income this year?',a:['$3,000','$6,000','$8,000','$0'],x:'Net loss is $6,000. $3,000 this year, $3,000 carried to next year.'},
['Sell at a loss and buy it back within **30 days** before or after? That’s a **wash sale**. The loss is disallowed for now.',['cal','30','days','Before or after'],'Buying a call on it, or a convertible bond for it, counts too.'],
{q:'Sold at a loss June 1, bought back June 20. The loss is:',a:['Disallowed for now','Fully deductible','Doubled','Gone forever'],x:'It gets added to the cost of the new shares.'},
['A **gift** usually keeps the giver’s cost. An **inheritance** resets to the value at death.',['pair','gift','Gift: old cost','will','Inherited: reset','vs']],
{q:'Your aunt paid $10 a share. She dies when it’s worth $60, and you inherit it. Your cost basis is:',a:['$60','$10','$35','$0'],x:'Inherited stock resets to the value at death. As a gift, it would have been $10.'},
['Selling only some? The IRS assumes the **first ones in** go first, unless you name the exact shares.',['chain',[['doc','Oldest: sold first'],['doc','Middle'],['doc','Newest']],0],'First in, first out is called FIFO.'],
['Most stock dividends you get in cash are **qualified** and taxed at the lower rate. Bond interest is taxed like a paycheck.',['pair','coin','Dividends: lower','doc','Interest: higher','vs']],
{sort:'Taxed at the lower long-term rate?',L:'Yes',R:'No',items:[['Stock held 14 months, sold at a gain',0],['Stock held 4 months, sold at a gain',1],['Corporate bond interest',1],['A qualified dividend',0]],x:'Over a year, or a qualified dividend.'}
],['Long-term means MORE than one year.','$3,000 a year against other income. The rest carries forward.','Wash sale: 30 days either side.','Gift keeps the old cost. Inheritance resets.']);

ch('corporate-actions','trade','Splits, buyouts and buybacks','When a company changes its shares','works','pizza',[
['A **2-for-1 split** cuts the same pizza into more slices. 100 shares at $80 become 200 at $40.',['pie',8,2,'Same pizza, more slices'],'Your cost per share is cut in half as well.'],
{q:'You have 100 shares at $90. After a 2-for-1 split you have:',a:['200 at $45','200 at $90','50 at $180','100 at $45'],x:'Still $9,000 in total.'},
['Not so round? Multiply the shares by the ratio and divide the price by it. 3-for-2 turns 100 at $60 into **150 at $40**.',['num','100 × 3/2','= 150 shares at $40','pizza']],
['A **reverse split** does the opposite: fewer shares at a higher price. The total never changes.',['pie',4,1,'Fewer, bigger slices'],'Companies often do it to keep a low price from getting them kicked off an exchange.'],
{q:'You have 1,000 shares at $2. After a 1-for-10 reverse split you have:',a:['100 at $20','10,000 at $0.20','100 at $2','1,000 at $20'],x:'Still $2,000.'},
['A **stock dividend** works like a small split. You get more shares, and your cost per share drops. No tax yet.',['pair','pie','More shares','ptag','Lower cost each','']],
['In a **merger**, two companies become one. In an **acquisition**, one buys the other. Shareholders usually vote.',['flow','factory','Buyer','shop','Target','cash','Cash or stock']],
['A **tender offer** is a public offer to buy shares at a set price, usually above the market, by a deadline.',['one','mega','Tender offer',['cal','cash']],'Do nothing and you keep your shares.'],
{q:'A company offers $40 for shares trading at $33, good until June 30. That’s a:',a:['Tender offer','Rights offering','Stock split','Proxy vote'],x:'A set price and a deadline.'},
['An **exchange offer** swaps your security for another. A **buyback** is the company buying its own.',['pair','cards','Exchange: a swap','factory','Buyback: its own',''],'Fewer shares means more earnings per share. A company buying its own stock follows limits so it doesn’t push up the price.'],
['In a **spin-off**, a company turns part of itself into a new company and hands you shares in it.',['flow','factory','Parent','shop','New company','pie','Shares to you']],
['Your firm must pass along notices and **deadlines** in time for you to answer. Miss one and you can lose real money.',['pair','mail','The notice','clock','The deadline','+']],
['When everything changes, the paperwork does too. Swapping shares in a merger counts as a **new sale**, so it’s registered unless exempt.',['one','stamp','Rule 145',['shake','doc']]],
{sort:'Does your total value change on the spot?',L:'Yes',R:'No',items:[['2-for-1 split',1],['Reverse split',1],['Tender your shares at a premium',0],['Stock dividend',1]],x:'Splits and stock dividends only change the count.'}
],['Split: more shares, lower price, same total.','Reverse split: fewer shares, higher price, same total.','Tender offer: set price, set deadline.','Firms must forward notices on time.']);

ch('accounts','acct','Kinds of accounts','Cash, fees and who makes the call','bank','key',[
['In a **cash account** you pay in full. In a **margin account** you borrow part, with your securities as collateral.',['pair','cash','Cash','scale','Margin','vs']],
['Some accounts charge per trade. A **fee-based** account charges a percent every year.',['pair','ptag','Per trade','cal','Yearly fee','vs']],
['A fee is wrong for someone who rarely trades. That’s **reverse churning**.',['pair','hour','Trades once a year','cash','Pays all year','']],
{sort:'Which account fits better?',L:'Per trade',R:'Yearly fee',items:[['Buys one stock a year and holds',0],['Trades and wants advice every week',1],['Holds bonds to maturity',0],['Wants ongoing advice on a big portfolio',1]],x:'Pay for what you use.'},
['**Discretion** means the rep picks the security, the amount, or buy or sell without asking. It needs **written** permission. Picking only time or price doesn’t count.',['page','Signed','Written permission'],'Leaving time and price up to the rep is good for that day only.'],
{sort:'Would it need written discretion?',L:'Yes',R:'No',items:[['Rep picks which stock',0],['Rep picks how many shares',0],['Rep picks the time of day',1],['Rep picks the price of your order',1]],x:'Security, amount, buy or sell: yes. Time or price only: no.'},
['A principal has to accept a discretionary account, and look over its trades **often**.',['one','p4','Watched closely',['lens','folder']]],
{q:'A client says, “Buy 100 shares of XYZ whenever you think the price is right today.” The rep:',a:['Can do it without written permission','Needs written discretion first','Needs a principal to place it','Can’t take that order'],x:'The client chose the stock, the amount and the side. Only time and price are left.'},
['An **options account** needs its own approval, and so does margin.',['pair','key','Options: approved','scale','Margin: approved','']],
['**Day trading** means buying and selling the same thing on the same day. Customers get a warning about the risks first.',['pair','runner','In and out','clock','Same day','']],
['An **omnibus** account holds many customers’ trades under one firm’s name.',['one','bus','Omnibus account',['crowd','tower']]],
{q:'A rep puts a buy-and-hold client into an account that charges 1.5% a year, and she makes one trade in two years. That’s:',a:['Reverse churning','Churning','Discretion','Front running'],x:'She’s paying for service she doesn’t use.'}
],['Cash: pay in full. Margin: borrow part.','Discretion = what, how much, or buy/sell. In writing.','Time and price only: no written permission needed.','Yearly fee + no trading = reverse churning.']);

ch('margin','acct','Buying on margin','Borrowing to buy, and the call you don’t want','bank','scale',[
['**Regulation T**: put up **50%**. Buy $20,000 of stock and you bring $10,000.',['bars',[['Your cash',10,'$10,000'],['The loan',10,'$10,000']],0]],
{q:'A customer with an open margin account buys $12,000 of stock. The Regulation T deposit is:',a:['$6,000','$3,000','$12,000','$2,000'],x:'Half of $12,000.'},
['What’s yours is the value minus the debt. Same as a house and a mortgage.',['balance',[['Stock value',18,'tape']],[['Your equity',8,'wallet'],['Debt',10,'bank']],'$18,000 − $10,000 = $8,000']],
{lab:'margin',t:'You bought $20,000 of stock and owe $10,000. Drag the value down and find the margin call.'},
['Keep at least **25%** on long positions and **30%** on short. Fall below and you get a **margin call**.',['pair','plant','Long: 25%','wave','Short: 30%',''],'These are FINRA’s minimums. Firms can ask for more, and most do.'],
['If you don’t pay, the firm can sell your stock **without calling you**.',['one','gavel','Sold'],'The trigger is the debt divided by 0.75. Owe $15,000 and the call comes at $20,000.'],
{q:'A long account holds $16,000 of stock and owes $13,000. Is it above the 25% minimum?',a:['No, equity is about 19%','Yes, equity is about 81%','Yes, equity is exactly 25%','It can’t be figured out'],x:'$3,000 ÷ $16,000 = 18.75%. That’s a margin call.'},
['It takes at least **$2,000** to open, or the full price if that’s less. The old $25,000 day trader minimum ended in June 2026.',['num','$2,000','To open margin','wallet'],'So a first purchase of $3,000 needs $2,000, not $1,500. Some firms have until October 2027 to drop the day trader rule.'],
['Borrowing cuts both ways. A 25% drop in the stock can wipe out **half** of your money.',['pair','rocket','Bigger gains','bomb','Bigger losses','+'],'$20,000 falls to $15,000. You still owe $10,000, so your $10,000 is now $5,000.'],
['You sign papers first. You agree to pledge your stock, and the firm can use it to borrow from a bank. That’s **hypothecation**.',['flow','p1','You','bank','Bank','folder','Your stock','cash','The loan'],'The credit and pledge agreements are required. The one that lets the firm lend out your shares is optional.'],
['Firms must hand over a **margin disclosure** at the start, and again every year.',['page','Margin risks','Every year']],
['Some things can’t be bought on margin: **mutual funds** and **new issues**, for the first 30 days.',['cal','30','days','No margin yet'],'Most options have to be paid for in full.'],
{q:'Who can sell the stock in a margin account when a call isn’t met?',a:['The firm, without notice','Only the customer','Only a court','The Federal Reserve'],x:'It’s in the agreement the customer signed.'}
],['Reg T: 50% up front.','Keep 25% long, 30% short. $2,000 to open.','Equity = value − debt.','The firm can sell without calling you.']);

ch('owners','acct','Whose name is on it','Joint, trust, business and kids’ accounts','home','couple',[
['An **individual** account has one owner. Nobody else can trade it without written permission, not even a spouse.',['one','p1','One owner',['pen','doc']]],
['Joint accounts. With **survivorship**, the survivor gets it all. **Tenants in common**: a share goes to the estate.',['pair','rings','Survivorship','will','Tenants in common','vs']],
['In a joint account either person can **trade**. But a check goes out to **both names**.',['pair','couple','Either can trade','mail','Paid to both','']],
{q:'Two friends own an account as tenants in common, 70/30. The one with 70% dies. Her share goes to:',a:['Her estate','Her friend','The state','The firm'],x:'Tenants in common keep separate shares. With survivorship, the friend would get it all.'},
['A **custodial** (UTMA) account: one child, one adult. The money is the child’s for good, and there’s no margin.',['pair','p3','Runs it','teddy','Owns it',''],'It uses the child’s Social Security number, and the child takes over at the age the state sets.'],
{sort:'Allowed in a custodial account?',L:'Yes',R:'No',items:[['Two children on one account',1],['A gift that can’t be taken back',0],['Buying on margin',1],['Mutual funds',0]],x:'One child, one adult, no borrowing.'},
['A **corporation** needs a corporate resolution naming who can trade. A **partnership** needs its partnership agreement.',['stack',[['Corporation','Resolution','tower'],['Partnership','Agreement','shake'],['Trust','Trust document','vault']],0]],
['A **trust** is run by a trustee for someone else’s benefit. **Revocable** can be changed. **Irrevocable** can’t.',['pair','key','Revocable','lock','Irrevocable','vs']],
{q:'Which paper shows who can trade for a corporation?',a:['Corporate resolution','Trust document','Partnership agreement','Power of attorney'],x:'The board passes it, and it names the people.'},
['**TOD**, transfer on death, names who gets the account. It skips probate court.',['one','mail','Transfer on death',['will','family']]],
['A **power of attorney** lets someone else act for you. **Limited** covers trades. **Full** can take money out too.',['pair','tape','Limited: trades','cash','Full: withdrawals too','vs'],'It ends when the owner dies.'],
['When a customer **dies**: mark the account, cancel open orders, and wait for the legal papers.',['steps',['Mark it','Cancel orders','Wait for papers'],2]],
['An account can carry a **number** instead of a name, if the firm has a signed letter saying who owns it.',['one','folder','Numbered account',['lock','pen']]],
{q:'A husband wants to trade in his wife’s individual account. He needs:',a:['Her written permission on file','Nothing, since they’re married','Her password','A court order'],x:'Marriage doesn’t matter. The paper does.'}
],['Survivorship: to the survivor. Tenants in common: to the estate.','UTMA: one child, one adult, no margin, no take-backs.','Corporation: resolution. Trust: trust document.','TOD skips probate.']);

ch('retirement','acct','Retirement accounts','Tax now or tax later','park','plant',[
['A **traditional IRA**: you may deduct what goes in, and you’re taxed when it comes out.',['steps',['Deduct','Grow','Taxed'],2]],
['A **Roth IRA**: it’s taxed going in, then comes out tax-free after **59½** and 5 years.',['steps',['Taxed','Grow','Tax-free'],2],'People with high incomes can’t put money straight into a Roth.'],
{sort:'Traditional or Roth?',L:'Traditional',R:'Roth',items:[['May be deductible going in',0],['Tax-free coming out',1],['Required withdrawals at 73',0],['Paid with already-taxed money',1]],x:'Traditional: tax later. Roth: tax now.'},
['The limit is **$7,500** a year across all your IRAs, plus $1,100 at 50 or older. You need earned income.',['num','$7,500','2026 and 2027','piggy'],'A paycheck is earned income. Dividends, interest and rent aren’t. Go over and it’s a 6% penalty each year.'],
{q:'Which counts as earned income for an IRA?',a:['Wages from a job','Stock dividends','Bond interest','Rent'],x:'You have to work for it.'},
['Take it out before **59½** and there’s a 10% penalty, with some exceptions.',['num','59½','Penalty ends','cake'],'Exceptions include death, disability, a first home (up to $10,000) and college costs.'],
['At **73**, withdrawals from a traditional IRA are required.',['num','73','Withdrawals start','cake'],'The first is due by April 1 of the next year. Miss one and the penalty is 25% of what you should have taken.'],
{q:'Required withdrawals from a traditional IRA currently start at:',a:['73','59½','65','70'],x:'59½ is when the penalty ends. 73 is when withdrawals start.'},
['Moving the money? If the check comes to you, it’s a **rollover**: **60 days** to put it back, once a year.',['cal','60','days','Rollover']],
['A **direct transfer** goes firm to firm. No clock and no limit.',['flow','bank','Old firm','bank','New firm','cash','Never touches you']],
{sort:'Rollover or direct transfer?',L:'Rollover',R:'Direct transfer',items:[['The check comes to you',0],['60 days to finish',0],['No time limit',1],['Firm to firm',1]],x:'If you touch the money, the clock starts.'},
['Work plans have code names. **401(k)**: companies. **403(b)**: schools and nonprofits. **457**: state and local government.',['stack',[['401(k)','Companies','tower'],['403(b)','Schools, nonprofits','hospital'],['457','Government','city']],-1]],
['Small businesses can use a **SEP**, where only the employer puts money in.',['one','shop','SEP: employer pays',['piggy','worker']],'A SIMPLE is the other small-business plan. There, workers put money in too.'],
['**ERISA** is the law that protects workers’ plans. A qualified plan can’t favor the bosses.',['one','scale','ERISA: fair to all']],
['In a **defined benefit** plan, the check is promised. In a **defined contribution** plan, only what goes in is set.',['pair','p7','Benefit: promised','plant','Contribution: grows','vs']],
{q:'A nurse at a nonprofit hospital most likely has a:',a:['403(b)','401(k)','457','SEP'],x:'403(b) is for schools and nonprofits.'}
],['Traditional: tax later. Roth: tax now.','$7,500 a year, plus $1,100 at 50 or older.','59½ ends the penalty. 73 starts withdrawals.','Rollover: 60 days. Direct transfer: no clock.']);

ch('open-account','acct','Opening an account','Who you are, what you want and who to call','bank','idcard',[
['Before opening an account, get four things: **name, birth date, address, ID number**. That’s the **customer identification program**.',['stack',[['Name','','dl'],['Date of birth','','cake'],['Address','','house'],['ID number','','finger']],-1],'A P.O. box won’t do. It has to be a real street address.'],
['Then **check** it, usually with a photo ID, and compare the name with the government’s lists.',['pair','dl','Photo ID','lens','Check the lists','+']],
['**Know your customer**: learn the facts that matter. Income, goals, time horizon, risk tolerance.',['hub','p1','Customer',[['wallet','Income'],['target','Goals'],['hour','Time'],['scale','Risk'],['folder','Taxes']],-1]],
{sort:'Must you have it to open the account?',L:'Must have',R:'Ask, but not required',items:[['Date of birth',0],['Trusted contact',1],['Home address',0],['ID number',0]],x:'The account can open without a trusted contact, as long as you asked.'},
['Ask for a **trusted contact** to call if something looks wrong. They can’t trade, and the account can open without one.',['pair','phone','Trusted contact','lock','Can’t trade','']],
['A **principal** has to approve every new account.',['one','stamp','Principal approves']],
{q:'Whose signature is always needed on a new cash account?',a:['The principal’s','The customer’s','The spouse’s','The transfer agent’s'],x:'The firm’s principal signs off. A plain cash account doesn’t always need the customer’s signature, but margin does.'},
['Is it a company? Find the real people behind it: anyone with **25%** or more, plus one person in charge.',['tree','A company',[['Owns 40%','p2'],['Owns 30%','p6'],['Runs it','p4']],-1],'These are called beneficial owners.'],
['The firm mails the information back to the customer within **30 days**, and checks again at least every **3 years**.',['pair','mail','In 30 days','cal','Every 3 years','']],
['Changed your address? The firm sends a notice to the **old** address too, in case it wasn’t you.',['flow','house','Old address','roof','New address','mail','Notice']],
['Work in the business and want an account at **another** firm? You need your own firm’s written OK first.',['pair','rep','Ask first','tower','Another firm','then'],'Tell the other firm where you work, too. Your household’s accounts count.'],
{q:'A rep wants to open a brokerage account at a different firm. She must:',a:['Get her firm’s written consent first','Do nothing, it’s private','Tell FINRA','Wait 90 days'],x:'That’s FINRA Rule 3210.'},
{q:'Which is NOT one of the four required ID items?',a:['Employer','Date of birth','Address','ID number'],x:'You’ll ask about the job, but it isn’t part of the ID check.'}
],['Name, birth date, address, ID number.','Principal approves every new account.','Trusted contact: ask, but it isn’t required.','Account at another firm: written OK first.']);

{const ST=['Placement','Layering','Integration'];
ch('dirty-money','road','Follow the dirty money','Catching launderers','laundry','washer',[
['**Money laundering** makes dirty money look clean, in three steps. **Placement**: get the cash in.',['steps',ST,0]],
['**Layering**: move it around until the trail is a mess.',['steps',ST,1]],
['**Integration**: spend it like it’s clean.',['steps',ST,2]],
{order:'Launder the money, in order.',items:['Placement','Layering','Integration'],x:'Placement, layering, integration. “Please Leave It.”'},
['More than **$10,000** in cash in a day? File a **CTR**. No suspicion needed.',['num','$10,000','More than this: CTR','cash'],'It goes in within 15 days.'],
['Splitting cash to stay under that is **structuring**. It’s a crime even if the money is clean.',['bars',[['Monday',9.5,'$9,500'],['Tuesday',9.5,'$9,500'],['Wednesday',9.5,'$9,500']],-1]],
['**$5,000** or more and suspicious? File a **SAR** within **30 days**, and **never tell the customer**.',['num','$5,000','Suspicious: SAR','siren']],
{sort:'CTR or SAR?',L:'CTR',R:'SAR',items:[['$12,000 cash, nothing odd',0],['A $6,000 wire that makes no sense',1],['$10,500 cash from a restaurant owner',0],['$8,000 moved in and out for no reason',1]],x:'CTR: cash over $10,000. SAR: $5,000 or more and suspicious.'},
['What looks suspicious? Someone who doesn’t care about fees, won’t explain the money, or moves it straight out again.',['one','sly','Red flags',['maze','plane']]],
['**FinCEN** collects the reports. **OFAC** keeps the list of people Americans can’t do business with.',['pair','folder','FinCEN: reports','lock','OFAC: the list','vs'],'That list is the SDN list: specially designated nationals. A match means block it and report it.'],
['Wires of **$3,000** or more carry the sender’s details.',['num','$3,000','Wire: name attached','plane']],
['When the government sends a **314(a)** list, search your accounts and answer in **14 days**.',['cal','14','days','314(a) request'],'Firms may also share tips with each other. That’s 314(b), and it’s optional.'],
['Every firm needs a written program, a named officer, training and independent testing.',['stack',[['Written program','','book'],['Named officer','','p4'],['Training','','cap'],['Independent test','Usually yearly','lens']],-1],'Senior management approves the program.'],
{q:'A firm files a suspicious activity report. When should it tell the customer?',a:['Never','Within 30 days','Before filing','If asked'],x:'Tipping off the customer is illegal.'},
{q:'A customer deposits $9,000 in cash on Monday, Tuesday and Wednesday. This looks like:',a:['Structuring','Layering','Integration','Free riding'],x:'Three deposits just under $10,000 are built to dodge the report.'}
],['Placement, layering, integration.','CTR: more than $10,000 cash. SAR: $5,000 and suspicious, 30 days.','Never tip off the customer.','OFAC keeps the list. FinCEN gets the reports.']);}

ch('paper','road','Records and privacy','What you keep, for how long, and who can see it','office','cabinet',[
['If it isn’t written down, it didn’t happen. **6 years**: ledgers. **4**: complaints. **3**: tickets, confirmations and emails.',['bars',[['Ledgers',6,'6 yrs'],['Complaints',4,'4 yrs'],['Emails, tickets',3,'3 yrs']],-1],'Account records also get 6 years, counted from when the account closes. Articles and minutes are kept for the life of the firm.'],
{q:'Customer complaints must be kept for:',a:['4 years','3 years','6 years','1 year'],x:'Complaints 4, tickets and emails 3, ledgers 6.'},
['The newest **2 years** have to be easy to reach.',['one','cabinet','Close at hand: 2 years']],
['A **confirmation** is the receipt for one trade. A **statement** comes at least every quarter.',['pair','stamp','Each trade','cal','Each quarter',''],'The confirmation is due by settlement. Most firms send statements monthly.'],
['A confirmation shows the price, the charge, the dates, and whether the firm was agent or principal.',['page','Confirm','Price, charge, dates']],
['Firms keep customers’ cash and securities **separate** from their own.',['pair','vault','Customers','tower','The firm','≠']],
{q:'How often must an account with activity get a statement, at a minimum?',a:['Every quarter','Every week','Every year','Only if asked'],x:'At least four times a year.'},
['**Regulation S-P** protects private data. Customers get a privacy notice and can opt out of some sharing.',['one','lock','Regulation S-P'],'You get the notice when you open the account. Firms also need a plan for keeping data safe and for a breach.'],
['Private means things like your **Social Security number, balance and trades**. What’s in the phone book isn’t.',['pair','dl','Private','book','Public','vs'],'A firm that sees who owns a stock while acting as trustee can’t use that list to find customers.'],
['Going away? A firm can **hold your mail** if you ask in writing and say for how long.',['one','mail','Hold my mail',['plane','cal']],'More than 3 months needs a good reason, like safety. Convenience isn’t one.'],
['A **business continuity plan** covers fire, flood or a cyberattack. Reviewed yearly, with two emergency contacts.',['one','umb','The backup plan',['fire','laptop']]],
['A customer can ask to see the firm’s **balance sheet**, and has to be told about SIPC.',['one','book','Ask to see it',['tower','umb']]],
{sort:'How long do you keep it?',L:'3 years',R:'6 years',items:[['Emails',0],['The general ledger',1],['Order tickets',0],['Account records after closing',1]],x:'Ledgers and account records are 6. Most everyday paper is 3.'}
],['Ledgers 6 years, complaints 4, emails and tickets 3.','Confirmation by settlement. Statement every quarter.','Customer assets stay separate.','Reg S-P: privacy notice and opt-out.']);

{const C=[['Correspondence','25 or fewer retail','mail'],['Retail','More than 25','mega'],['Institutional','Institutions only','tower']];
ch('ads','road','Ads, posts and cold calls','What you can say, and who checks it first','studio','mega',[
['There are three kinds of communication. It depends on **who** gets it.',['stack',C,-1]],
['Sent to **25 or fewer** retail investors in 30 days? It’s **correspondence**, and it’s supervised.',['num','25','or fewer: correspondence','mail']],
['More than 25? It’s a **retail communication**. A principal approves it **before** it goes out.',['one','stamp','Approved first']],
['Only for institutions? It’s supervised, but nobody has to approve it first.',['stack',C,2]],
{q:'A rep wants to email the same market letter to 40 retail clients. It’s:',a:['A retail communication, so a principal approves it first','Correspondence, so no approval is needed','Institutional, so no approval is needed','Not allowed'],x:'More than 25 retail investors in 30 days.'},
['A social media post that stays up needs approval too. Live chat is supervised.',['pair','news','Post: approval','phone','Chat: supervised','vs'],'Likes and shares count. Sharing someone else’s post can make it yours.'],
['Everything has to be **fair and balanced**. Mention the upside and you mention the risk.',['weigh','rocket','Upside','bomb','Risk',0]],
['No promises, no exaggeration, and no hiding bad news in the fine print.',['one','siren','“Guaranteed to double!”',['mega','dice']]],
['**Predictions** of performance are mostly banned today. From **February 1, 2027** they’re allowed with conditions.',['cal','1','February 2027','Projections'],'The firm will need a reasonable basis for the numbers and clear warnings with them.'],
{sort:'OK in an ad?',L:'OK',R:'Not OK',items:[['“All investing involves risk”',0],['“You can’t lose”',1],['Past results with the time period shown',0],['“Approved by the SEC”',1]],x:'Balanced and true is fine. Promises and SEC approval never are.'},
['Cold calls: **8 a.m. to 9 p.m.** in the **customer’s** time zone. Check the do-not-call lists.',['one','clock','8 a.m. to 9 p.m.'],'Two lists: the national one and your firm’s own. Your own customers can usually be called.'],
{q:'It’s 6:30 a.m. in California. Can a rep there cold call a prospect in New York?',a:['Yes, it’s 9:30 a.m. there','No, it’s too early in California','Only with a principal’s OK','Never on weekdays'],x:'The customer’s time zone counts.'},
['Say who you are, which firm you’re with, and that it’s a **sales call**. Records are kept.',['one','phone','Name, firm, reason',['idcard','clip']]],
{q:'A prospect says, “Don’t call me again.” The firm must:',a:['Put him on its own do-not-call list','Wait 30 days and try again','Call from another number','Send a texted ad instead'],x:'It has to be honored promptly, by everyone at the firm.'}
],['More than 25 retail investors in 30 days: approve it first.','Fair and balanced. No promises.','Cold calls: 8 to 9, their time zone.','“Don’t call me” goes on the firm’s own list.']);}

{const B=[['Disclosure','Say what it costs','page2'],['Care','Know it, compare it','lens'],['Conflicts','Find them, fix them','scale'],['Compliance','Written rules','book']];
ch('advice','road','Giving advice','Best interest, suitability and Form CRS','office','rep',[
['A **recommendation** is a suggestion a customer would take as a call to action.',['one','mega','“You should buy this”']],
['Explaining how bonds work is education. “You should buy this bond” is a recommendation.',['pair','cap','Education','mega','Recommendation','vs']],
{sort:'Is it a recommendation?',L:'Yes',R:'No',items:[['“This fund is right for you”',0],['A brochure on how bonds work',1],['“I’d sell that stock today”',0],['Taking an order you didn’t suggest',1]],x:'Would the customer hear it as “do this”?'},
['**Regulation Best Interest** covers retail customers. Four parts: disclosure, care, conflict, compliance.',['stack',B,-1]],
['**Disclosure**: before or when you recommend, say what it costs and what’s in it for you.',['stack',B,0]],
['**Care**: understand the product, and have good reason to think it’s in this customer’s best interest.',['stack',B,1],'Cost always matters, but the cheapest isn’t automatically the best.'],
['**Conflicts**: find them, and disclose or remove them. Sales contests on specific products in a short window are out.',['stack',B,2]],
{q:'A rep pushes a pricier share class because it pays him more. Which part of Reg BI does he break first?',a:['Care','Compliance','Registration','None, if the client agrees'],x:'He isn’t putting the customer’s interest first.'},
['**Form CRS** is a short summary of services, fees and conflicts. Retail customers get it at the start.',['page','Form CRS','Short and plain'],'Two pages at most for a brokerage firm.'],
['**Suitability** covers customers outside Reg BI, like institutions.',['pair','p1','Retail: Reg BI','tower','Others: suitability','vs']],
['Suitability asks three things. Could it be right for **anyone**? Is it right for **this** person? Is it too much **trading**?',['stack',[['Reasonable basis','For anyone?','crowd'],['Customer-specific','For this one?','p1'],['Quantitative','Too many trades?','churn']],-1]],
['What do you need to know first? Age, finances, tax status, goals, experience, time, cash needs and risk.',['hub','p1','Customer',[['cake','Age'],['wallet','Money'],['target','Goals'],['hour','Time'],['scale','Risk']],-1]],
{q:'Which law or rule sets the standard when a broker recommends a stock to a retail customer?',a:['Regulation Best Interest','Regulation T','Rule 144','Regulation M'],x:'Reg T is margin. Reg M is offerings. Rule 144 is restricted stock.'},
{q:'A client insists on a risky trade you didn’t suggest. You should:',a:['Mark it unsolicited and place it','Refuse, always','Call it your recommendation','Place it in your own account'],x:'It’s the customer’s own idea. The ticket says so.'}
],['Recommendation = a call to action.','Reg BI: disclosure, care, conflict, compliance.','Form CRS goes to retail customers at the start.','Suitability covers everyone else.']);}

ch('cheating','cheat','How people cheat','Rigging the price','alley','siren',[
['**Manipulation** is anything that fakes a price or fakes demand. It breaks the big anti-fraud rule, **10b-5**.',['one','mask','Fake prices, fake demand'],'FINRA adds a catch-all, Rule 2010: act with high standards of honor.'],
['**Pump and dump**: hype a cheap stock with lies, then sell to everyone who believed you.',['line','crash','Pump, then dump']],
['Spreading **rumors** you know are false counts too. If you hear one, tell compliance.',['one','whisper','Rumors']],
['**Front running**: a big order is coming, so you trade ahead of it.',['pair','p3','You first','crowd','Then the client','']],
{q:'A rep learns a client will buy 500,000 shares, and buys for himself first. That’s:',a:['Front running','Churning','Painting the tape','Freeriding'],x:'It’s cutting in line ahead of a big order.'},
['Same idea: you can’t trade ahead of your firm’s **research report** either.',['pair','runner','You first','news','Then the report','no']],
['And if you hold a customer’s order, you can’t trade for the firm at a price that would have **filled** it.',['pair','tower','Firm','p1','Customer first','then']],
['**Marking the close**: trading at the last minute to push the final price. **Marking the open** does it in the morning.',['one','clock','Marking the close']],
['**Painting the tape**: fake trades so it looks busy. **Spoofing**: big orders you plan to cancel.',['pair','tape','Fake trades','mask','Fake orders',''],'Wash trades are buying from yourself. Matched trades are doing it with a friend.'],
{q:'A trader buys a burst of shares at 3:59 p.m. to lift the final price. That’s:',a:['Marking the close','Backing away','Churning','Freeriding'],x:'The closing price is the one everybody quotes.'},
['**Churning**: trading an account over and over just for commissions.',['one','churn','Churning']],
['**Backing away**: a dealer won’t honor its own quote.',['one','sly','Backing away',['tape','trader']]],
['**Freeriding**: selling stock you never paid for. The account is frozen for **90 days**.',['cal','90','days','Frozen']],
{sort:'Name the trick.',L:'Front running',R:'Painting the tape',items:[['Buying ahead of a client’s big order',0],['Trading with a friend so it looks busy',1],['Selling ahead of a fund’s big sale',0],['Buying and selling to yourself',1]],x:'Front running cuts in line. Painting the tape fakes the crowd.'},
['Firms can’t **pay** a reporter or an influencer to talk a stock up, or **bully** another dealer over its prices.',['pair','cash','No paid hype','bear','No bullying','']],
['During a new offering, the banks selling it can’t bid for the stock to push it up. That’s **Regulation M**.',['one','anchor','Regulation M',['tower','bell']]],
{q:'Two traders buy and sell the same shares to each other all day so the stock looks active. That’s:',a:['Painting the tape','Front running','Backing away','Hedging'],x:'Nothing real changed hands.'}
],['Manipulation = faking a price or demand.','Front running: cutting ahead of a big order.','Freeriding: frozen 90 days.','Never act on or pass along a rumor.']);

ch('inside-info','cheat','Insider trading','Secrets you can’t use','alley','eye',[
['**Insider trading** needs two things. The information is **material** (it matters) and **nonpublic** (nobody knows yet).',['pair','scale','Material','lock','Nonpublic','+']],
{sort:'Inside information?',L:'Yes',R:'No',items:[['A merger that hasn’t been announced',0],['Yesterday’s published earnings',1],['A failed drug test nobody’s heard about',0],['A CEO’s speech on live TV',1]],x:'It has to matter, and it has to be secret.'},
['The **tipper** leaks it. The **tippee** trades on it. Both are liable.',['flow','p3','Tipper','p2','Tippee','whisper','The secret']],
['An insider isn’t just the CEO. It’s anyone with the secret: a **lawyer, a printer, a spouse**.',['stack',[['The CEO','','p4'],['The lawyer','','p2'],['The printer','','worker'],['The spouse','','rings']],-1],'Family counts. If your spouse or parent tells you a secret, the law assumes you owe them silence.'],
{q:'You overhear news of a merger that isn’t public. You should:',a:['Not trade, and tell compliance','Buy a little','Tell only family','Tell every client equally'],x:'Don’t trade it, don’t share it, report it.'},
['Firms build **information barriers** between the people making deals and the people trading.',['one','wall','Information barrier'],'Firms also keep a watch list of stocks they know secrets about.'],
['Civil: up to **3 times** the profit or the loss avoided. Criminal, for a person: up to **$5 million** and **20 years**.',['num','3×','Civil penalty','gavel'],'A firm that looked the other way can be punished too.'],
['People who traded on the other side at the same time can **sue** you. They’re called contemporaneous traders.',['one','judge','They can sue',['crowd','gavel']]],
['The person who turns you in can get a **reward** from the SEC, 10% to 30% of the money collected.',['bars',[['Low end',10,'10%'],['High end',30,'30%']],1]],
['Executives still need to sell stock. A **10b5-1 plan** sets the trades up in advance, before they know anything.',['one','cal','Planned in advance',['p4','lock']]],
{q:'An insider avoids a $50,000 loss by selling early. The largest civil penalty is:',a:['$150,000','$50,000','$100,000','$5 million'],x:'Up to three times the profit made or loss avoided.'},
{q:'Who can be guilty of insider trading?',a:['Anyone who trades on or passes along the secret','Only company officers','Only people who made a profit','Only registered reps'],x:'Tippers are liable even if they never traded.'}
],['Material + nonpublic.','Tipper and tippee are both liable.','Civil 3×. Criminal $5 million and 20 years.','Heard something? Don’t trade, don’t tell, report it.']);

{const H=[['Hold','15 business days','lock'],['Longer review','+10','lens'],['State or court asked','+30','gavel']];
ch('career-enders','cheat','Career enders','What you can never do with a customer','court','cuffs',[
['Never **guarantee** a customer against loss, and never cover their losses.',['one','bomb','“You can’t lose”']],
['**Sharing** in an account needs written approval from the customer and the firm, in proportion to what each put in.',['pie',4,1,'Only your share'],'Immediate family can skip the proportion rule.'],
{q:'A client loses $4,000 on a stock you picked. You may:',a:['Do nothing to cover the loss','Pay back half quietly','Pay it all if your firm approves','Promise it won’t happen again'],x:'Making up a customer’s loss is prohibited.'},
['Don’t **borrow** from customers, outside narrow exceptions like immediate family.',['pair','cash','No loans','family','Family: ask first',''],'Banks are fine too. Lending money is their business.'],
['Never **sign for them**, even with permission. That’s forgery.',['one','pen','Never sign for them',['doc','cuffs']]],
['Don’t hold **blank signed forms**, don’t back-date, and don’t change a record.',['pair','page2','Blank forms','cal','Back-dating','no']],
{q:'A client is traveling and tells you by phone to sign the form for her. You:',a:['Refuse. She has to sign it herself','Sign and write your initials','Sign if a principal watches','Sign and mail her a copy'],x:'A signature of convenience is still forgery.'},
['Using a customer’s money or stock as your own is **conversion**. That’s stealing, and it gets you barred.',['one','thief','Conversion',['wallet','cuffs']],'Even drafting a check from a customer’s bank account takes written permission, kept on file for 3 years.'],
['Industry people and their immediate family can’t buy stock **IPOs** (Rule 5130).',['one','lock','IPOs: off limits',['mic','family']]],
{sort:'Can this person buy the IPO?',L:'Yes',R:'No',items:[['A registered rep',1],['A schoolteacher',0],['A rep’s spouse',1],['A retired nurse',0]],x:'The public gets first crack, not the industry.'},
['If a customer 65 or older looks exploited, the firm can **hold** the payout and call the trusted contact.',['stack',H,0],'It also covers younger adults who can’t protect themselves.'],
['The hold can grow: **15** business days, plus 10, plus 30.',['num','15+10+30','Business days','shield']],
['Never pay commissions to someone who isn’t **registered**, and never let them talk investments with clients.',['pair','coin','Commission','p1','Not registered','no'],'A retired rep can be paid on old business under a written contract signed before retiring.'],
{sort:'Allowed or not?',L:'Allowed',R:'Not allowed',items:[['Borrowing from your mother, under firm rules',0],['Promising to cover a client’s loss',1],['Signing for a client who asked you to',1],['Reporting a red flag to compliance',0]],x:'Permission from the customer never makes forgery OK.'}
],['Never guarantee, never cover losses.','Never sign for a client, even if asked.','Industry people can’t buy IPOs.','Senior hold: 15, plus 10, plus 30 business days.']);}
