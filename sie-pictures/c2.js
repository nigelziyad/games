/* SECTION 2: products and their risks */
{const LINE=[['Secured lenders','1st','vault'],['Other lenders','2nd','bank'],['Subordinated lenders','3rd','chair'],['Preferred stock','4th','p7'],['Common stock','Last','crowd']];
ch('stocks','stock','Stocks','What owners get, and where they stand in line','market','pie',[
['**Common stock** gets a vote and the most room to grow. Its dividend isn’t promised.',['pair','flag','Vote','plant','Growth','+']],
['**Preferred stock** usually gives up the vote. In return it gets a set dividend, paid before common.',['cmp','Common','p1','Preferred','p7',[['Votes','Usually no vote'],['Dividend not promised','Set dividend'],['Most growth','Acts like a bond'],['Paid last','Paid before common']]]],
{sort:'Common or preferred?',L:'Common',R:'Preferred',items:[['Votes for the board',0],['Gets a set dividend',1],['Paid last in bankruptcy',0],['Price moves like a bond',1]],x:'Common votes and grows. Preferred gets paid first and acts like a bond.'},
['If the company fails, everyone lines up. Lenders are paid first.',['stack',LINE,0]],
['Common stockholders are last, and often get nothing. But they can’t lose more than they put in. That’s **limited liability**.',['stack',LINE,4]],
{order:'The company is bankrupt. Who gets paid first?',items:['Secured lenders','Subordinated lenders','Preferred stock','Common stock'],x:'Lenders before owners, and preferred before common.'},
['A preferred dividend is a percent of **par**, usually $100. So a 6% preferred pays $6 a year.',['num','6% × $100','= $6 a year','coins']],
['**Cumulative** preferred: skipped dividends pile up and must be paid before common gets a cent.',['bars',[['Year 1',1,'$5'],['Year 2',2,'$10'],['Year 3',3,'$15']],2]],
{q:'A cumulative preferred stock skipped its $4 dividend last year. This year, before common gets anything, preferred holders are owed:',a:['$8','$4','$0','$12'],x:'Last year’s $4 plus this year’s $4.'},
['Preferred comes in other flavors too.',['stack',[['Convertible','Trades in for common','key'],['Callable','Company can buy it back','phone'],['Participating','Can get extra','gift'],['Adjustable','Dividend moves with rates','tape']],-1]],
['Preferred pays a fixed amount, so it acts like a bond. When interest rates rise, its price tends to **fall**.',['seesaw',-1,'Interest rates','Preferred']],
['The **board** decides on dividends. Shareholders never vote on them.',['one','p4','The board decides']],
['When a company buys back its own shares, they’re called **treasury stock**. No vote and no dividend.',['stack',[['Issued','10 million','doc'],['Treasury stock','−2 million','vault'],['Outstanding','8 million','crowd']],1],'Don’t mix it up with Treasuries, which are loans to the government.'],
['Price times shares outstanding is **market cap**, the size of the company.',['num','$50 × 8M','= $400 million','tower'],'People sort companies into large cap, mid cap and small cap. Smaller usually means riskier.'],
{q:'Which do common shareholders NOT vote on?',a:['The dividend','The board of directors','A merger','A stock split'],x:'The board sets dividends.'}
],['Line order: lenders, preferred, common.','Cumulative = missed dividends pile up.','The board decides dividends, not shareholders.','Treasury stock has no vote and no dividend.']);}

ch('stock-more','stock','Votes, rights and exits','Proxies, warrants, foreign stock and Rule 144','office','flag',[
['Two ways to vote. **Statutory** spreads votes evenly across seats. **Cumulative** lets you stack them all on one person, which helps small shareholders.',['bars',[['Statutory',100,'100 a seat'],['Cumulative',300,'300 on one']],1]],
{q:'You own 100 shares and 3 board seats are open. Under cumulative voting, the most votes you can give one person is:',a:['300','100','33','3'],x:'100 shares × 3 seats, all on one name.'},
['A **proxy** lets someone else cast your vote, like an absentee ballot.',['page','Proxy','Your vote, by mail']],
['Shares in street name? Your firm has to **forward** the proxy and the company’s reports to you.',['flow','factory','Company','p1','You','mail','Proxy']],
['When a company sells more shares, your slice shrinks. A **preemptive right** lets you buy enough to keep it the same size.',['pie',5,1,'Keep your slice']],
['**Rights** let current owners buy new shares **below** today’s price, for a few weeks.',['pair','ptag','Below market','hour','For weeks','']],
['**Warrants** last for years, and start with a price **above** the market.',['cmp','Rights','hour','Warrants','cal',[['A few weeks','Years'],['Below the market','Above the market'],['For current owners','Often added to a bond']]],'Companies attach warrants to a bond to make it more tempting. By law, anything that can turn into stock counts as an equity security, warrants included.'],
{sort:'Rights or warrants?',L:'Rights',R:'Warrants',items:[['Good for a few weeks',0],['Good for years',1],['Priced below the market',0],['Attached to a bond as a sweetener',1]],x:'Rights: short and cheap. Warrants: long and priced above the market.'},
['An **ADR** is a U.S. receipt for a foreign company’s stock. You pay in dollars but still carry **currency risk**.',['flow','globe','Foreign firm','p1','You','doc','ADR'],'Dividends arrive in dollars, and the foreign country may take tax out first.'],
{q:'Which risk does an ADR carry that a U.S. stock doesn’t?',a:['Currency risk','Market risk','Business risk','Liquidity risk'],x:'If the foreign currency drops, so does the ADR, even though it trades in dollars.'},
['Not all stock can be sold freely. **Rule 144** is the exit door for **restricted** stock (bought privately) and **control** stock (held by insiders).',['pair','lock','Restricted: private','p4','Control: insider','']],
['Restricted stock is usually held at least **6 months**, or a year if the company doesn’t report to the SEC.',['cal','6','months','Holding period']],
['Insiders can only sell a little at a time: **1%** of the shares or the average week’s trading, whichever is bigger, every 90 days.',['num','1%','Every 90 days','crown'],'Insiders, or control persons, are officers, directors and owners of 10% or more.'],
['**Penny stocks** trade under **$5** and off the big exchanges. Customers get a risk warning and sign off before the first trade.',['num','$5','Below this: penny stock','coin']],
{q:'You bought stock in a private placement from a company that reports to the SEC. How long before you can sell under Rule 144?',a:['6 months','30 days','1 year','2 years'],x:'Six months for a reporting company. One year if it doesn’t report.'}
],['Cumulative voting = shares × seats, all on one person.','Rights: weeks, below market. Warrants: years, above.','ADR = foreign stock, with currency risk.','Rule 144: hold 6 months. Insiders sell 1% every 90 days.']);

ch('seesaw','bond','The seesaw','Bond prices and yields, the most tested idea','park','doc',[
['You own a bond that pays 5%. Then new bonds come out paying 7%.',['pair','doc','Yours: 5%','doc','New: 7%','vs']],
['Nobody wants yours at full price. So its price has to drop.',['seesaw',-1]],
['If new bonds pay only 3%, everyone wants yours. The price climbs.',['seesaw',1]],
{lab:'bond',t:'Drag the rate. This bond pays 5% for 10 years. Watch what buyers will give you for it.'},
['That’s the rule. **Rates up, prices down. Rates down, prices up.** Every time.',['seesaw',-1]],
['Longer bonds swing harder. Being stuck with a bad rate for 30 years hurts more than for 3.',['bars',[['1 year',1,' '],['10 years',4,' '],['30 years',7,' ']],2],'The measure of that swing is called duration. Lower coupons swing harder too.'],
['Below par is a **discount**. Above par is a **premium**.',['stack',[['$1,100','Premium','balloon'],['$1,000','Par','coin'],['$900','Discount','anchor']],-1]],
['The coupon never changes, but the price does. **Current yield** is yearly interest divided by today’s price.',['num','$50 ÷ $900','= 5.56%','coins']],
{lab:'yield',t:'Drag the price of a bond that pays $50 a year. The cheaper you buy it, the more you earn.'},
{q:'A bond with a 6% coupon trades at $1,200. Its current yield is:',a:['5%','4%','6%','7.2%'],x:'$60 divided by $1,200 is 5%.'},
['**Yield to maturity** adds the gain or loss at the end. Buy at $900 and you also pocket $100 at maturity, so it’s higher.',['steps',['Coupon','Current yield','To maturity','To call'],2]],
['On a **discount** bond the four yields climb in this order. On a **premium** bond they fall. At par they’re all the same.',['bars',[['Coupon',5,' '],['Current yield',6,' '],['To maturity',7,' '],['To call',8,' ']],3]],
{order:'A discount bond. Tap the yields from lowest to highest.',items:['Coupon','Current yield','Yield to maturity','Yield to call'],x:'Coupon, current yield, yield to maturity, yield to call. Flip it for a premium bond.'},
['A **basis point** is one hundredth of a percent. Half a percent is 50 basis points.',['num','0.50%','50 basis points','lens']],
['Sell a bond between payments and the buyer owes you the interest earned so far. That’s **accrued interest**.',['flow','p2','Buyer','p0','You','cash','Price + interest','doc','Bond']],
{q:'Rates rise. Which bond drops the most?',a:['A 30-year zero-coupon bond','A 3-month T-bill','A 5-year note','A 1-year CD'],x:'Long bonds swing hardest, and zero-coupon bonds more than others of the same length.'}
],['Rates up, bond prices down.','Current yield = yearly interest ÷ price.','Discount: coupon, current, maturity, call climb. Premium: they fall.','Longer bonds swing more. 100 basis points = 1%.']);

ch('yield-curve','bond','Reading bond prices','Quotes, curves and what taxes leave you','floor','tape',[
['Bond prices are quoted as a percent of par. **98** means $980.',['num','98','= $980','doc']],
['Each **point** is $10. So 101½ is $1,015.',['num','101½','= $1,015','coins']],
['Treasuries use **32nds**. 99:16 means 99 and 16/32, which is $995.',['num','99:16','= $995','city'],'After the colon, count 32nds. 16 of them is a half.'],
{q:'A corporate bond is quoted at 97. For one bond you pay:',a:['$970','$97','$1,030','$9,700'],x:'97% of $1,000 is $970.'},
['Line up yields from short to long and you get the **yield curve**. Normally, longer pays more.',['curve','normal']],
['When short pays more than long, it’s **inverted**. That often comes before a recession.',['curve','inverted']],
['When they all pay about the same, it’s **flat**.',['curve','flat']],
{q:'Two-year notes yield 5% and ten-year notes yield 4%. The yield curve is:',a:['Inverted','Normal','Flat','Steep'],x:'Short pays more than long. That’s upside down.'},
['Risky bonds pay more than Treasuries. The gap is the **credit spread**, and it widens when people get scared.',['bars',[['Treasury',4,'4%'],['Junk bond',8,'8%']],1]],
['Taxes change the winner. **After-tax yield** is the yield times what you keep. In a 35% bracket you keep 65%.',['num','6% × 65%','= 3.9% kept','coins']],
['Now flip it. Divide a muni’s yield by what you’d keep, and you see what a taxable bond must pay to tie.',['num','4% ÷ 65%','= 6.15%','bridge'],'That’s the tax-equivalent yield.'],
{lab:'tax',t:'A taxable bond pays 6% and a muni pays 4%. Drag the tax bracket and find where the muni wins.'},
{q:'A muni yields 3.5%. For someone in a 30% bracket, a taxable bond would tie at:',a:['5%','4.55%','2.45%','3.5%'],x:'3.5% ÷ 70% = 5%.'},
['Accrued interest: corporate and muni bonds pretend every month has **30 days**. Treasuries count the real days.',['pair','doc','30-day months','city','Real days','vs'],'Interest is counted up to, but not including, the day the trade settles.'],
['Want to see real prices? Corporate bond trades show up on FINRA’s **TRACE**. Munis show up on **EMMA**.',['pair','tape','TRACE: corporate','bridge','EMMA: munis','']]
],['98 = $980. One point = $10.','Inverted curve: short pays more than long.','After-tax = yield × what you keep.','Tax-equivalent = muni yield ÷ what you keep.']);

ch('bond-kinds','bond','Company bonds','Who backs it, and who can end it early','works','factory',[
['Every company bond has a contract, called the **indenture**. A **trustee** makes sure the company sticks to it.',['page','Indenture','The bond’s contract']],
['Company bonds: **secured** ones are backed by property. A **debenture** is backed by a promise. **Subordinated** debt waits behind the others.',['stack',[['Secured','Property','roof'],['Debenture','A promise','shake'],['Subordinated','Last lender paid','chair']],1]],
['Secured bonds are named for what stands behind them.',['stack',[['Mortgage bond','Buildings','tower'],['Equipment trust','Planes and trucks','plane'],['Collateral trust','Other securities','folder']],-1]],
['An **income bond** pays interest only if the company earns enough. A **guaranteed bond** has a second company promising to pay.',['pair','wallet','Income: only if earned','shield','Guaranteed: a backup','']],
{sort:'Is property backing it?',L:'Secured',R:'Unsecured',items:[['Mortgage bond',0],['Debenture',1],['Equipment trust certificate',0],['Subordinated debenture',1]],x:'A debenture is only the company’s word.'},
['Ratings grade the borrower. **Investment grade** stops at **BBB-** (S&P) or **Baa3** (Moody’s). Below that is **high yield**, or junk.',['stack',[['AAA','Strongest','trophy'],['AA','','medal'],['A','','medal'],['BBB-','The cutoff','flag'],['BB and below','Junk','bomb']],3],'The big three agencies are S&P, Moody’s and Fitch.'],
{q:'Which is the lowest investment-grade rating?',a:['BBB-','BB+','A-','B'],x:'One step lower, BB+, is high yield.'},
['Bonds come with options. A **callable** bond lets the issuer pay you back early, usually after rates fall. Good for them, not you.',['flow','factory','Issuer','p1','You','cash','Paid early'],'To make up for it, a callable bond pays a bit more. Call protection is the stretch of years when they can’t.'],
['A **puttable** bond is the reverse. You can hand it back. Good for you.',['flow','p1','You','factory','Issuer','doc','Handed back','cash','Your money']],
['A **convertible** bond trades in for stock. $1,000 at a $40 conversion price is 25 shares.',['num','$1,000 ÷ $40','25 shares','key'],'If the bond trades at $1,100, the stock has to be at $44 for the two to be worth the same. That’s the parity price.'],
{q:'A $1,000 bond converts at $50 a share. How many shares is that?',a:['20','50','5','25'],x:'$1,000 divided by $50 is 20.'},
['Convertibles pay a **lower** coupon, because the chance to own the stock is worth something.',['bars',[['Plain bond',6,'6%'],['Convertible',4,'4%']],1]],
{sort:'Who does this feature help?',L:'The issuer',R:'The investor',items:[['Callable',0],['Puttable',1],['Convertible',1],['Call protection',1]],x:'Only the call belongs to the issuer.'},
['A **zero-coupon** bond pays nothing along the way. You buy it cheap and get par at the end.',['bars',[['You pay',600,'$600'],['You get back',1000,'$1,000']],1]],
['The catch: you owe tax on the growth every year, before you see any cash. That’s **phantom income**.',['one','ghost','Phantom income']],
['A **sinking fund** is money saved up to pay bondholders back. **Refunding** is swapping old debt for cheaper new debt.',['pair','piggy','Sinking fund','cards','Refunding','']],
['**Term** bonds all come due on one day. **Serial** bonds come due a few at a time.',['pair','cal','Term: all at once','stairs','Serial: in steps','vs']],
{q:'Rates fall from 7% to 4%. A company can swap out its old 7% bonds early only if they are:',a:['Callable','Puttable','Convertible','Secured'],x:'The call lets the issuer pay them off and borrow again for less.'}
],['Debenture = a promise, no property.','Callable helps the issuer. Puttable helps you.','Investment grade stops at BBB- or Baa3.','Zeros: tax every year on money you haven’t seen.']);

ch('treasuries','bond','Treasuries','Lending to Uncle Sam','capitol','city',[
['**Treasuries** are loans to the U.S. government. Virtually no default risk.',['one','city','Treasuries']],
['**Bill, note, bond**: short, medium, long. Bills pay no coupon. You buy at a discount.',['bars',[['Bill',1,'1 yr or less'],['Note',5,'2 to 10'],['Bond',9,'20 or 30']],-1]],
['Pay $970 for a bill, get $1,000 back, and the $30 is your interest.',['num','$1,000 − $970','= $30 interest','coins']],
{q:'Which Treasury lasts a year or less and pays no coupon?',a:['T-bill','T-note','T-bond','TIPS'],x:'Bills are sold below par and pay par at the end.'},
['**TIPS** fight inflation. The principal rises with prices, so the interest checks grow too.',['one','shield','TIPS beat inflation',['bread','balloon']]],
['**STRIPS** are Treasuries cut into zero-coupon pieces. You buy low and get par later.',['one','cards','STRIPS: no coupons',['city','cal']]],
['**Treasury receipts** look the same, but a bank or broker makes them. Only STRIPS are backed directly by the government.',['pair','city','STRIPS: direct','bank','Receipts: a bank','vs']],
{sort:'Does it pay interest every six months?',L:'Yes',R:'No',items:[['T-note',0],['T-bill',1],['TIPS',0],['STRIPS',1]],x:'Bills and STRIPS are bought at a discount instead.'},
['The government sells them by **auction**. A **noncompetitive** bid takes whatever rate comes and always gets filled.',['one','gavel','Auction']],
['Big banks place **competitive** bids and name the yield they want. Ask too much and you get nothing.',['pair','p1','Noncompetitive','tower','Competitive','vs']],
{q:'A small investor wants to be sure she gets the new T-bills. She should place:',a:['A noncompetitive bid','A competitive bid','A limit order','A stop order'],x:'She accepts the winning yield and is always filled.'},
['Treasury interest is taxed by the federal government, **not** by states or cities.',['pair','city','Federal: yes','house','State: no','']],
{q:'Which interest is taxed by the federal government but not by states?',a:['Treasury note','Corporate bond','Ginnie Mae','Municipal bond'],x:'Corporate and Ginnie Mae interest is taxed at every level. Munis are generally free of federal tax.'},
['No paper either. Treasuries exist only as **book entry**, and you can start with $100.',['one','laptop','Book entry only']],
['**Savings bonds** are different. You can’t trade them at all. You cash them in with the Treasury.',['one','piggy','Savings bonds: no trading']]
],['Bill: 1 year or less. Note: 2 to 10. Bond: 20 or 30.','TIPS grow with inflation. STRIPS pay no coupon.','Noncompetitive bids always get filled.','Federal tax yes, state tax no.']);

ch('mortgages','bond','Mortgages and agencies','Home loans, bundled and sliced','town','house',[
['Bundles of home loans are **mortgage-backed**. They pay every month, part interest and part principal.',['flow','house','Homeowners','p2','You','cash','Every month']],
['A normal bond pays you back at the end. Here you’re paid back a little every month, like the loans inside.',['pair','cal','Bond: at the end','coins','Here: every month','vs']],
['**Ginnie Mae** has the full backing of the U.S. Fannie Mae and Freddie Mac don’t have an explicit guarantee.',['stack',[['Ginnie Mae','Full U.S. backing','city'],['Fannie Mae','No explicit promise','house'],['Freddie Mac','No explicit promise','house']],0]],
{q:'Which is backed by the full faith and credit of the U.S. government?',a:['Ginnie Mae','Fannie Mae','Freddie Mac','A bank’s debenture'],x:'G is for government.'},
['Rates fall, people refinance, and your money comes back early. That’s **prepayment risk**.',['seesaw',1,'Rates','Early payoffs']],
['Rates rise, nobody refinances, and it comes back late. That’s **extension risk**.',['seesaw',-1,'Rates','Early payoffs']],
{q:'Rates drop sharply. Owners of mortgage-backed securities should expect:',a:['Their money back early','Their money back late','Bigger checks for longer','No change at all'],x:'Homeowners refinance, so the old loans are paid off.'},
['A **CMO** slices the pool into layers called **tranches**. A PAC tranche has the steadiest schedule.',['stack',[['PAC','Steadiest','clock'],['Companion','Takes the surprises','wave'],['Z','Paid last','hour']],0]],
['The **companion** soaks up surprises so the PAC doesn’t have to. The **Z** waits until everyone else is paid.',['stack',[['PAC','Steadiest','clock'],['Companion','Takes the surprises','wave'],['Z','Paid last','hour']],1]],
['CMOs are so different that a firm can’t compare them to a CD or a Treasury in an ad.',['pair','cake','CMO','city','Treasury','no']],
['**Asset-backed securities** do the same thing with car loans, credit cards and student loans.',['flow','car','Car loans','p1','You','cash','Every month']],
['Mortgage-backed interest is taxed at **every** level.',['stack',[['Treasuries','Federal only','city'],['Mortgage-backed','Every level','house'],['Munis','Usually no federal tax','bridge']],1],'Federal Home Loan Bank and Farm Credit bonds are the exception. They skip state tax.'],
{sort:'Prepayment or extension?',L:'Prepayment',R:'Extension',items:[['Rates fall',0],['Rates rise',1],['Money comes back early',0],['Money comes back late',1]],x:'Falling rates bring early payoffs. Rising rates drag them out.'}
],['Paid monthly: part interest, part principal.','Only Ginnie Mae has full U.S. backing.','Rates fall: prepayment. Rates rise: extension.','PAC is the steadiest tranche.']);

ch('munis','bond','City bonds','Who pays it back, and who skips the tax','harbor','bridge',[
['Cities and states borrow too. Those are **municipal bonds**, or munis. Ask one question: who pays it back?',['one','bridge','Municipal bonds']],
['A **general obligation** bond is paid by taxes. A **revenue** bond is paid by the project, like bridge tolls.',['pair','city','GO: taxes','toll','Revenue: tolls','vs']],
{sort:'Which pays it back?',L:'Taxes (GO)',R:'The project',items:[['A bond for a public school',0],['A toll bridge bond',1],['An airport bond paid by fees',1],['A bond backed by property tax',0]],x:'GO = taxes. Revenue = what the project earns.'},
['The big draw: muni interest is generally free of **federal** tax. So it suits people in **high tax brackets**.',['pair','umb','No federal tax','p4','High bracket','']],
['Live in the state that issued it? You usually skip **state** tax too.',['one','flag','Your own state'],'Bonds from Puerto Rico, Guam and the U.S. Virgin Islands skip all three: federal, state and local.'],
['Compare after tax. In a 35% bracket, a taxable 6% leaves 3.9%. A 4% muni wins.',['bars',[['Taxable 6%',3.9,'3.9% kept'],['Muni 4%',4,'4% kept']],1]],
{q:'An investor in a 30% bracket compares a taxable 6% bond with a 4.5% muni. Which pays more after federal tax?',a:['The muni','The taxable bond','They tie','Neither pays interest'],x:'6% × 70% = 4.2%. The muni keeps 4.5%.'},
['Only the **interest** is tax-free. If you sell a muni at a profit, you owe tax on the profit.',['pair','coin','Interest: no tax','cash','Profit: taxed','']],
['Don’t put a muni in an IRA. The tax break is wasted.',['pair','bridge','Muni','lock','IRA','no']],
['Short-term notes are named for what pays them off. **TAN**: taxes. **RAN**: revenue. **BAN**: a bond to be sold later.',['stack',[['TAN','Taxes','city'],['RAN','Revenue','toll'],['BAN','A future bond','bridge']],-1],'A variable rate demand note is a cousin. Its rate resets often, and you can hand it back at full price.'],
{q:'A city borrows for six months until property taxes come in. It issues a:',a:['Tax anticipation note','Bond anticipation note','Revenue bond','Bankers’ acceptance'],x:'Taxes will pay it off, so it’s a TAN.'},
{q:'Who gets the most from a muni?',a:['Someone in the top tax bracket','A student with no income','A retiree investing inside an IRA','A pension fund that pays no tax'],x:'The higher your bracket, the more a tax break is worth.'}
],['GO = taxes. Revenue = project income.','Muni interest is free of federal tax, best for high brackets.','Profits from selling a muni are still taxed.','Never waste a muni inside an IRA.']);

ch('muni-deals','bond','How cities sell bonds','Bids, paperwork and the odd types','town','stamp',[
['A **GO** bond usually needs voters to say yes, and there may be a cap on how much the city can owe.',['one','flag','Voters say yes first',['crowd','city']]],
['A **revenue** bond needs proof the project will earn enough. That’s a **feasibility study**.',['one','lens','Will it earn enough?',['toll','bridge']]],
['In a **competitive** sale, underwriters send sealed bids. The lowest cost to the city wins.',['one','gavel','Lowest cost wins',['mail','tower']],'Common for GO bonds.'],
['In a **negotiated** sale, the city picks one underwriter and they work out the terms.',['one','shake','Pick one, then talk',['city','tower']],'Common for revenue bonds.'],
{sort:'GO or revenue bond?',L:'GO',R:'Revenue',items:[['Usually sold by sealed bids',0],['Needs a feasibility study',1],['Needs a yes from voters',0],['Paid by airport fees',1]],x:'GO: voters, taxes, bids. Revenue: study, fees, negotiation.'},
['Buyers of a new muni get the **official statement** by settlement.',['page','Official statement','By settlement']],
['Look munis up on **EMMA**, the MSRB’s free site. Every security also has a **CUSIP**, a 9-character ID.',['one','lens','EMMA',['bridge','idcard']]],
['The city keeps reporting after the sale: its finances every year, and big events as they happen.',['pair','cal','Every year','siren','Big events','+'],'Missed payments, rating changes and bond calls all go on EMMA.'],
{q:'Where would you look up the official statement for a city’s bonds?',a:['EMMA','EDGAR','TRACE','BrokerCheck'],x:'EMMA is for munis. EDGAR is where companies file with the SEC.'},
['**Double-barreled**: the project pays first, then taxes. **Moral obligation**: the state may help, but doesn’t have to.',['stack',[['Double-barreled','Project, then taxes','toll'],['Moral obligation','State may help','shake']],-1]],
['A **special tax** bond is paid by one tax, like gas. A **special assessment** is paid by the people who benefit, like a block getting sidewalks.',['pair','oil','One tax','street','Your block pays','']],
['Sometimes a city builds a plant and a company rents it. The **company** backs that bond, so check its credit.',['flow','city','City','factory','Company','roof','Building','cash','Rent'],'It’s called an industrial development bond.'],
{q:'A city issues bonds to build a factory leased to a tire company. The bonds are only as safe as:',a:['The tire company','The city’s taxpayers','The state','The MSRB'],x:'The company’s rent pays the bonds.'},
['Bonds that mostly help a private business can get hit by the **alternative minimum tax**. Some munis are fully **taxable**.',['pair','stadium','Stadium: maybe AMT','bridge','Some: fully taxed','']],
['Muni dealers must deal **fairly**, and tell you every important fact at or before the trade.',['one','scale','Fair dealing']],
{q:'In which sale do underwriters send sealed bids?',a:['Competitive','Negotiated','Best efforts','Private placement'],x:'The bid with the lowest borrowing cost wins.'}
],['Competitive: sealed bids, lowest cost. Negotiated: pick one and talk.','GO needs voters. Revenue needs a feasibility study.','New munis come with an official statement. Look them up on EMMA.','Industrial development bonds are backed by the company.']);

{const M=[['Commercial paper','Company IOU','doc'],['Bankers’ acceptance','Foreign trade','ship'],['Repo','Sell, buy back','shake'],['Negotiable CD','$100,000 and up','bank']];
ch('money-market','bond','Parking cash','Loans for a year or less','harbor','anchor',[
['Now short-term debt, a year or less. That’s the **money market**: where big borrowers park and find cash.',['one','hour','The money market']],
['It’s safe and easy to sell. The trade-off is a low return.',['gauge',.12,'Money market']],
['**Commercial paper** is an unsecured company IOU. It stays at **270 days or less** so it never has to register.',['cal','270','days','Commercial paper']],
['A **bankers’ acceptance** is a bank-backed payment for foreign trade.',['flow','ship','Exporter','globe','Buyer','doc','Bank guarantee']],
{q:'Which one pays for importing and exporting?',a:['Bankers’ acceptance','Commercial paper','Repo','T-bill'],x:'See foreign trade, think bankers’ acceptance.'},
['A **repo** is selling securities with a promise to buy them back. It’s really a short loan. **Negotiable CDs** are $100,000 and up, and can be traded.',['stack',M,2],'Seen from the lender’s side, it’s a reverse repo.'],
{sort:'Money market or not?',L:'Yes',R:'No',items:[['90-day commercial paper',0],['A 10-year Treasury note',1],['A 6-month T-bill',0],['Common stock',1]],x:'Money market means debt due in a year or less.'},
['A **money market fund** holds all this for you and aims to keep each share at **$1**.',['num','$1.00','Money market fund','piggy'],'It can still lose money, and it isn’t FDIC-insured.'],
['A **brokered CD** is a bank CD bought through your broker. Sell it early and you take the market price, which may be less.',['pair','bank','Bank CD','laptop','Brokered CD',''],'The bank’s FDIC coverage still applies, up to the limit. Some brokered CDs last for years or can be called.'],
{q:'Why does commercial paper stay at 270 days or less?',a:['To skip SEC registration','To earn a higher rating','To avoid federal tax','To qualify for SIPC'],x:'Short-term paper is exempt from registration.'},
{q:'A client will need his down payment in four months. The best home for it is a:',a:['Money market fund','Growth stock fund','30-year bond','Variable annuity'],x:'He can’t afford a drop, and he needs the cash soon.'}
],['A year or less, safe, low return.','Commercial paper: 270 days or less.','Foreign trade = bankers’ acceptance. Sell and buy back = repo.','Money market funds aim for $1 but aren’t insured.']);}

ch('options','opt','Options','The right to buy or sell at a locked price','floor','key',[
['An option is like optioning a script. Pay a little now to lock the price, and only go through with it if it’s worth it.',['flow','p1','You','clap','Script owner','coin','Small fee','lock','Locked price']],
['A **call** is the right to **buy** at a locked price. You want the stock to go up.',['line','up','Call buyers want this']],
['A **put** is the right to **sell** at a locked price. You want it to go down.',['line','down','Put buyers want this']],
['The locked price is the **strike**. What you pay for the option is the **premium**. One contract covers **100 shares**.',['stack',[['XYZ','The stock','factory'],['Jan','When it expires','cal'],['50 call','Right to buy at $50','key'],['at 3','$3 a share = $300','cash']],-1]],
{lab:'call',t:'You bought a 50 call for $300. Drag the stock price and watch your profit.'},
['Below 50 you just let it expire. The most a **buyer** can lose is the premium.',['pay','call']],
['You paid 3, so you break even at 53. **Calls add**: strike + premium.',['num','50 + 3','Breakeven 53','scale']],
{lab:'put',t:'Now you bought a 50 put for $300. Drag the price down.'},
['**Puts subtract**: 50 − 3 = 47.',['num','50 − 3','Breakeven 47','scale']],
{q:'An investor buys 1 XYZ 40 call at 2. The breakeven is:',a:['42','38','40','2'],x:'Calls add: 40 + 2 = 42.'},
['Every buyer needs a **seller**. The seller keeps the premium and takes on the obligation.',['flow','p1','Buyer: a right','p3','Seller: a duty','cash','Premium','doc','Promise'],'A seller is also called a writer, and is said to be short.'],
['Sell a call on stock you don’t own and your loss is **unlimited**. The price can climb forever.',['pay','scall']],
['Sell a put and you may have to buy at the strike, even if the stock goes to zero. A 50 put sold at 3 can lose $4,700.',['pay','sput']],
{sort:'Who’s hoping the stock goes up?',L:'Bullish',R:'Bearish',items:[['Buys a call',0],['Buys a put',1],['Sells a put',0],['Sells a call',1]],x:'Buy a call or sell a put: up. Buy a put or sell a call: down.'},
['The most a **seller** can make is the premium. That’s it.',['num','+$300','A seller’s best day','cash']],
{q:'Which position has unlimited loss?',a:['Selling an uncovered call','Buying a call','Buying a put','Selling a put'],x:'There’s no ceiling on a stock price.'}
],['Call = right to buy. Put = right to sell.','Calls add, puts subtract.','Buyers can lose only the premium. Sellers can earn only the premium.','Uncovered call = unlimited loss.']);

ch('options-work','opt','Putting options to work','Insurance, income and what a premium is made of','home','umb',[
['You own a stock and fear a drop. Buy a put. That’s a **protective put**, and it works like insurance.',['one','umb','Protective put']],
{lab:'protect',t:'You own 100 shares at $50 and bought a 45 put for $200. Drag the price down and see the floor.'},
['If the stock falls, the put lets you sell at the strike. If it doesn’t, you’re out the premium.',['pair','bomb','Stock falls','shield','You’re covered','']],
['Own the stock and want income? Sell a call on it. That’s a **covered call**. You keep the premium, but your gain is capped.',['flow','p1','You','p0','Buyer','key','Right to buy','cash','Premium'],'Breakeven is what you paid for the stock minus the premium.'],
{lab:'cover',t:'You own 100 shares at $50 and sold a 55 call for $200. Drag the price up and see the ceiling.'},
{q:'An investor owns a stock and fears a drop. The best protection is to:',a:['Buy a put','Buy a call','Sell a put','Buy more stock'],x:'The put locks in a price to sell at.'},
['Fear a drop in the whole market? Buy puts on an index. **Index options settle in cash**, since nobody can hand you 500 stocks.',['pair','basket','Index','cash','Cash','']],
['**In the money** means it’s worth using now. A call when the stock is above the strike. A put when it’s below.',['stack',[['Call, stock above strike','In','coins'],['Call, stock below strike','Out','sad'],['Put, stock below strike','In','coins'],['Put, stock above strike','Out','sad']],-1],'If the stock is right at the strike, it’s at the money.'],
{sort:'The stock is at 48. In or out of the money?',L:'In',R:'Out',items:[['A 45 call',0],['A 50 call',1],['A 50 put',0],['A 45 put',1]],x:'Calls want the stock above the strike. Puts want it below.'},
['A premium has two parts. Stock at 54, a 50 call at 6: 4 is **intrinsic value**, 2 is **time value**.',['bars',[['Intrinsic',4,'$4'],['Time',2,'$2'],['Premium',6,'$6']],2]],
['Time value melts away. At expiration it’s zero.',['one','hour','Time value']],
{q:'Stock is at 33. A 30 call costs 5. How much is time value?',a:['2','3','5','8'],x:'33 − 30 = 3 of intrinsic value. The other 2 is time.'},
{sort:'Protect it or bet on it?',L:'Protection',R:'Speculation',items:[['Owns stock, buys a put',0],['Buys calls alone, hoping for a jump',1],['Short a stock, buys a call',0],['Buys puts alone, hoping for a crash',1]],x:'Hedging protects something you already have.'}
],['Protective put = insurance. Covered call = income with a cap.','Index options settle in cash.','Calls are in the money above the strike, puts below.','Premium = intrinsic + time value.']);

ch('options-fine','opt','Options fine print','Getting approved, exercising and settling','court','clip',[
['You can’t just start trading options. A **principal** has to approve the account first.',['one','stamp','Approved first']],
['The customer gets the **options disclosure document** at or before approval. It explains the risks.',['page','Options disclosure','Before the first trade']],
['Then there’s a signed agreement, due back within **15 days**. Miss it and you can only close what you have.',['cal','15','days','Sign and return']],
['Selling uncovered options is the riskiest move, so it takes special approval and an extra warning.',['gauge',.97,'Uncovered options']],
{order:'Open an options account, in order.',items:['Give the disclosure document','Principal approves','First trade','Agreement back in 15 days'],x:'The booklet comes at or before approval. The signature can follow the first trade.'},
['**American** style: use it any time. **European** style: only at expiration.',['pair','flag','American: any time','cal','European: the end','vs']],
['Stock options and index options aren’t twins.',['cmp','Stock','factory','Index','basket',[['100 shares','A basket of stocks'],['Usually American','Often European'],['Deliver shares','Deliver cash']]]],
['Buyers **exercise**. Sellers get **assigned**. The **OCC** guarantees every trade.',['flow','p1','Exercises','p3','Assigned','shield','OCC'],'The OCC picks a firm at random. The firm then picks a customer in a fair way.'],
{q:'An options seller defaults. Who makes sure the buyer is paid?',a:['The OCC','SIPC','FINRA','The issuer of the stock'],x:'The OCC stands between every buyer and seller.'},
['Most options are never exercised. You get out with the opposite trade: **buy to open, sell to close**.',['pair','key','Buy to open','door','Sell to close','then']],
['Monthly options expire on the **third Friday**. One that’s in the money by a penny is exercised for you.',['cal','3rd','Friday','Expiration']],
['Exercise a stock option and the shares move the next business day, **T+1**.',['steps',['Exercise: Monday','Shares move: Tuesday'],1]],
['**LEAPS** are options that last a long time, up to about 3 years.',['cal','3','years','LEAPS']],
['After a **2-for-1 split**, one 50 call becomes two 25 calls. Same total.',['pie',8,2,'1 × 50 = 2 × 25'],'An ordinary cash dividend changes nothing.'],
{q:'You own 1 XYZ 60 call. The stock splits 2 for 1. Now you have:',a:['2 calls at 30','1 call at 30','2 calls at 60','1 call at 120'],x:'Twice the contracts at half the strike.'}
],['Disclosure document at or before approval. Agreement back in 15 days.','American: any time. European: only at the end.','The OCC guarantees every contract.','Index options settle in cash. Stock options in shares, T+1.']);

ch('funds','fund','Mutual funds','One small check, a slice of everything','market','basket',[
['A **mutual fund** pools money from many people and buys a big basket.',['flow','crowd','Investors','basket','Fund','cash','Money in','pie','Shares']],
['**NAV** is what one share of the basket is worth. Add the sales charge and you get **POP**, the price you pay.',['stack',[['NAV','$9.50','basket'],['Sales charge','$0.50','rep'],['POP','$10.00','wallet']],2],'NAV is net asset value: assets minus debts, divided by shares. POP is public offering price.'],
['You **buy at POP** and **sell back at NAV**.',['flow','p1','You','basket','Fund','cash','POP','coin','NAV']],
['The charge is a percent of POP, not NAV. So divide: **POP = NAV ÷ (1 − charge)**.',['num','$9.50 ÷ 0.95','= $10.00','coins']],
{lab:'load',t:'A fund’s NAV is $10. Drag the sales charge and watch the price you pay.'},
{q:'NAV is $19.00 and the sales charge is 5%. What’s the POP?',a:['$20.00','$19.95','$18.05','$20.95'],x:'$19.00 ÷ 0.95 = $20.00.'},
['You don’t know your price when you order. Everyone gets the **next** NAV, figured after the 4 p.m. close. That’s **forward pricing**.',['one','clock','Priced after 4 p.m.']],
['When you sell back, the fund must pay within **7 days**. The top legal sales charge is **8.5%**.',['cal','7','days','To get paid']],
{q:'You order a mutual fund at 2 p.m. Which price do you get?',a:['The NAV figured after today’s close','The NAV from this morning','The live price at 2 p.m.','Yesterday’s closing NAV'],x:'Forward pricing: always the next one.'},
['Three ways to pay. **A**: up front. **B**: when you leave. **C**: a level fee every year.',['stack',[['Class A','Up front','door'],['Class B','When you sell','bag'],['Class C','Every year','cal']],-1],'Big money for a long time? Usually A. A year or two? Usually C.'],
['Buy more, pay less. The levels where the charge drops are **breakpoints**.',['bars',[['$10,000',5.5,'5.5%'],['$50,000',4.5,'4.5%'],['$100,000',3.5,'3.5%']],-1]],
['Can’t put it all in today? A **letter of intent** gives you the discount now and **13 months** to get there.',['cal','13','months','Letter of intent'],'It can reach back 90 days too.'],
['**Rights of accumulation** count what you already own. No deadline.',['one','basket','Counts what you have']],
{q:'The charge drops at $25,000. A client is investing $24,500 and the rep says nothing. That’s:',a:['Breakpoint selling','A letter of intent','Rights of accumulation','Perfectly fine'],x:'It’s prohibited. The rep must tell them how close they are.'},
['**12b-1 fees** pay for marketing every year. A fund can say **no-load** only if they’re 0.25% or less.',['num','0.25%','The no-load limit','mega']],
['All the yearly costs together are the **expense ratio**. It comes out of the fund, so you never see a bill.',['one','scale','Expense ratio',['coins','folder']]],
{q:'An investor has $400,000 for a stock fund and plans to hold it for 15 years. Usually the cheapest is:',a:['Class A','Class B','Class C','Any of them, they cost the same'],x:'At that size the up-front charge mostly disappears, and the yearly fee is low.'}
],['Buy at POP, sell back at NAV.','POP = NAV ÷ (1 − sales charge).','Letter of intent: 13 months. Paid within 7 days.','No-load: 12b-1 fees of 0.25% or less.']);

ch('fund-types','fund','Funds of every kind','ETFs, closed-end funds and who runs what','city','stack3',[
['The law sorts funds into families. The biggest is **management companies**, and it has two kinds: open-end and closed-end.',['tree','1940 Act funds',[['Open-end','basket'],['Closed-end','lock'],['UIT','vault'],['Face-amount','doc']],0],'A mutual fund is an open-end fund. Face-amount certificates barely exist anymore.'],
['A **closed-end** fund sells a fixed number of shares once. After that people trade them, above or below NAV.',['flow','p1','Investor','p2','Investor','doc','Shares','cash','Market price']],
['An **ETF** is a basket that trades all day, like a stock. Many just copy an index, so they’re cheap.',['line','zig','Trades all day']],
{sort:'Buy it from the fund, or on an exchange?',L:'The fund',R:'An exchange',items:[['Mutual fund',0],['Closed-end fund',1],['ETF',1],['Open-end fund',0]],x:'Mutual fund and open-end fund are the same thing.'},
['An **ETN** holds nothing. It’s a bank’s promise, so it carries **credit risk**.',['pair','basket','ETF: owns it','doc','ETN: a promise','vs']],
['**Leveraged** and **inverse** funds are built for one day. They’re generally wrong for buy-and-hold.',['cal','1','day','Then they reset']],
['A **UIT** buys a basket once and leaves it alone. No manager, and a set end date.',['one','lock','UIT: fixed basket']],
{q:'Which has no manager and a set end date?',a:['A UIT','A closed-end fund','An ETF','A money market fund'],x:'It’s bought once and left alone.'},
['**Active** managers pick what to buy. **Passive** funds just copy an index, which costs less.',['pair','p4','Active: picks','tape','Passive: copies','vs'],'People who run a fund can’t trade with it, apart from a few narrow exceptions.'],
['Every fund has a goal, and the goal tells you what’s inside.',['stack',[['Growth','Rising companies','rocket'],['Income','Bonds, dividends','coins'],['Balanced','Stocks and bonds','scale'],['Sector','One industry','factory'],['Index','Copies a list','tape']],-1]],
['A fund is run by a team, and each one has a job.',['hub','basket','Fund',[['crowd','Board'],['p7','Adviser'],['vault','Custodian'],['folder','Transfer agent'],['mega','Distributor']],1],'The board watches over it. The adviser picks. The custodian holds. The transfer agent keeps the list. The distributor sells.'],
{q:'Who decides what a mutual fund buys and sells?',a:['The investment adviser','The board of directors','The custodian','The transfer agent'],x:'The board hires and watches the adviser.'},
['You get the **prospectus**, or a short summary version, no later than when you buy. Want more? Ask for the **statement of additional information**.',['pair','doc','Prospectus','book','Extra detail',''],'Funds report to shareholders twice a year.'],
['Reinvest your dividends and you **still** owe tax on them. Swapping one fund for another in the same family counts as a sale.',['one','folder','Taxed anyway',['basket','coins']]],
['A fund that calls itself **diversified** follows a rule: with 75% of its money, no more than 5% in one company.',['pie',20,1,'5% at most'],'It also can’t own over 10% of that company’s voting stock.'],
{q:'An investor buys a fund at 11 a.m. and sells it at 2 p.m. the same day at the market price. It was most likely:',a:['An ETF','A mutual fund','A UIT bought from the sponsor','A money market fund'],x:'Mutual funds are priced once a day. ETFs trade all day.'}
],['Mutual fund = open-end, bought from the fund at the next NAV.','Closed-end and ETF: trade on an exchange.','ETF owns the basket. ETN is a bank’s promise.','The adviser picks. The custodian holds.']);

ch('annuities','fund','Annuities','Trading a pile of money for a paycheck','home','clock',[
['An **annuity** is a deal with an insurance company. You pay in now. It can pay you later, even for life.',['flow','p1','You now','p3','You later','cash','Pay in','coin','Income']],
['In a **fixed** annuity the insurer takes the risk. In a **variable** one, **you** do.',['pair','shield','Fixed: insurer','wave','Variable: you','vs']],
['Variable money sits in a **separate account**, away from the insurer’s own. That makes it a **security**.',['pair','vault','General: fixed','basket','Separate: variable',''],'So the seller needs a securities license as well as an insurance license.'],
{q:'In a variable annuity, who takes the investment risk?',a:['The owner','The insurer','The FDIC','The state'],x:'The money rides the market, so the owner carries the risk.'},
['While you save, you buy **accumulation units**. When payments start they become a fixed number of **annuity units**, and the checks vary.',['steps',['Accumulation units','Payments start','Annuity units'],2]],
['**Life only** pays the most and stops when you die. Adding a period or a spouse means smaller checks.',['bars',[['Life only',6,' '],['Period certain',5,' '],['Joint',4,' ']],0]],
{q:'Which payout gives the biggest monthly check?',a:['Life only','Life with 10 years certain','Joint and survivor','They’re all equal'],x:'It ends with you, so the insurer can pay more while you’re alive.'},
['Growth is **tax-deferred**. Take earnings out before **59½** and you owe tax plus a 10% penalty.',['num','59½','Before this, a 10% penalty','cake'],'Earnings are counted as coming out first, and they’re taxed like a paycheck.'],
['Leave early and you pay a **surrender charge**. So it’s wrong for anyone who needs the cash soon.',['bars',[['Year 1',7,'7%'],['Year 3',5,'5%'],['Year 5',3,'3%'],['Year 8',.2,'0%']],0]],
{q:'Who’s the worst fit for a variable annuity?',a:['Someone buying a house next year','Someone 20 years from retirement','Someone who maxed out their 401(k)','Someone who doesn’t need the cash'],x:'Surrender charges punish anyone who needs the money soon.'},
['Die while you’re still saving and your family usually gets at least what you put in. That’s the **death benefit**.',['one','family','Death benefit',['shield','cash']],'It isn’t free. Variable annuities charge a yearly fee for it.'],
['A **1035 exchange** swaps annuities tax-free. But it can restart the surrender charges.',['flow','doc','Old annuity','doc','New annuity','key','No tax']],
['A principal has to review every variable annuity sale, within **7 business days** of getting the full application.',['cal','7','business days','Principal review']],
['**Variable life insurance** is a cousin: a death benefit whose size can ride the market.',['pair','umb','Life insurance','wave','Rides the market','+']],
{sort:'Whose risk is it?',L:'The insurer’s',R:'The investor’s',items:[['Fixed annuity',0],['Variable annuity',1],['The general account',0],['The separate account',1]],x:'If it rides the market, it’s the investor’s risk.'}
],['Variable = your risk, separate account, a security.','Before 59½: tax plus 10% on earnings.','Life only pays the most per month.','Surrender charges: wrong for short-term money.']);

ch('education','fund','529s, ABLE and city pools','Savings with the MSRB’s name on them','school','cap',[
['A **529 plan** is for education. Growth comes out federally tax-free when it’s spent on school.',['one','cap','529 plan',['plant','book']],'An older cousin, the Coverdell account, takes only $2,000 a year per child.'],
['The **owner** controls it, not the student. The student is the **beneficiary**.',['pair','p3','Owner: control','p1','Student: benefit',''],'The owner can switch to another family member without tax.'],
['**Prepaid** plans lock in tuition. **Savings** plans invest in the market.',['pair','lock','Prepaid','plant','Savings','vs']],
['Spend it on something else and the **earnings** are taxed, plus a 10% penalty.',['pair','school','School: no tax','car','A car: tax + 10%','vs'],'Money for K–12 counts too, up to $20,000 a year.'],
{q:'A grandmother opens a 529 for her grandson. Who controls the account?',a:['The grandmother','The grandson','His parents','The state'],x:'The owner stays in charge, even after he turns 18.'},
['**Direct-sold** plans come straight from the state and cost less. **Adviser-sold** plans come through a broker, with sales charges.',['pair','city','Direct: cheaper','rep','Adviser: advice','vs']],
['Your own state may give you a **tax break** for using its plan. A rep should tell you to check.',['one','flag','Check your state first',['cap','coins']]],
['Money left over? Up to **$35,000** in a lifetime can move into the student’s Roth IRA.',['num','$35,000','Leftovers to a Roth','cap'],'The 529 has to have been open for at least 15 years.'],
{sort:'Prepaid plan or savings plan?',L:'Prepaid',R:'Savings',items:[['Locks in tuition',0],['Rides the market',1],['Buys college credits today',0],['Could be worth less later',1]],x:'Prepaid locks a price. Savings invests and hopes to beat it.'},
['529s are run by states, so they’re **municipal fund securities**, and **MSRB** rules apply. The booklet is a **program disclosure document**.',['page','Program disclosure','For a 529 plan'],'Firms that run these plans send the MSRB data on them twice a year.'],
['**ABLE accounts** help people with a disability that began before age **46** save for its costs, tax-free.',['num','46','Disability began before','wheelch'],'Most of the money doesn’t count against government benefits.'],
['A **local government investment pool**, or LGIP, is where cities park cash together.',['one','pool','LGIP: city cash',['city','bridge']],'It works a bit like a money market fund, for governments only.'],
{sort:'Municipal fund security or not?',L:'Yes',R:'No',items:[['529 savings plan',0],['ABLE account',0],['LGIP',0],['Mutual fund',1]],x:'529, ABLE and LGIP: all run by states or cities, all under MSRB rules.'},
{q:'Which regulator writes the rules for 529 plan sellers?',a:['The MSRB','The Fed','The OCC','FinCEN'],x:'States run the plans, so they count as municipal fund securities.'}
],['The owner controls a 529, not the student.','Not for school: tax plus 10% on earnings.','Direct-sold costs less. Adviser-sold comes with advice.','529, ABLE and LGIP: municipal fund securities, MSRB rules.']);

ch('alternatives','alt','Real estate and partnerships','REITs, oil wells and pass-through taxes','town','roof',[
['A **REIT** lets you own a slice of many buildings, the way a fund gives you a slice of many stocks.',['one','roof','REIT']],
['An **equity** REIT owns property and collects rent. A **mortgage** REIT lends and collects interest.',['pair','key','Equity: rent','coin','Mortgage: interest','vs'],'A hybrid does both.'],
['It must pay out at least **90%** of its taxable income. In return, it skips tax at the company level.',['num','90%','Paid to shareholders','roof'],'Shareholders usually pay ordinary tax on those dividends.'],
['Only **listed** REITs sell in seconds. Non-listed and private ones can trap your money for years.',['stack',[['Listed','On an exchange, sells fast','phone'],['Registered, non-listed','Hard to sell','hour'],['Private','Hardest to sell','lock']],0]],
{q:'A client may need her money any day but wants real estate income. The best fit is a:',a:['Listed REIT','Private REIT','Limited partnership','Hedge fund'],x:'The other three are illiquid.'},
['A **limited partnership** is a business you join directly, like an oil well or an apartment building.',['one','oil','Limited partnership'],'The exam calls this family direct participation programs, or DPPs.'],
['The **general partner** runs it, with unlimited liability. **Limited partners** can lose only what they put in.',['pair','p3','General: all in','crowd','Limited: capped','']],
['Income **and losses** pass through to the partners. A REIT passes through income, **never losses**.',['stack',[['REIT','Income only','roof'],['Partnership','Income and losses','oil']],1]],
{sort:'What does it pass through?',L:'Income only',R:'Income and losses',items:[['A REIT',0],['An oil partnership',1],['A mortgage REIT',0],['A real estate limited partnership',1]],x:'REIT: never losses.'},
['Those losses are **passive**. They only cancel passive income, not your paycheck.',['pair','oil','Passive loss','cash','Paycheck','no']],
['**Tenants in common** each own a fraction of the property directly.',['pie',4,1,'Each owner has a share']],
{q:'Partnership losses can be used to reduce:',a:['Income from another partnership','Your salary','Stock dividends','Bond interest'],x:'Passive losses only cancel passive income.'}
],['REIT: pays out 90%, passes through income, never losses.','Partnership: income and losses. General partner has unlimited liability.','Passive losses offset only passive income.','Only listed REITs are easy to sell.']);

ch('partnerships','alt','Inside a partnership','Three papers, three businesses and who gets paid','harbor','oil',[
['Three papers make a partnership. The **certificate** gets filed with the state.',['stack',[['Certificate','Filed with the state','stamp'],['Partnership agreement','Who does what','shake'],['Subscription agreement','Asking to join','clip']],0]],
['The **partnership agreement** is the rule book: rights, duties and who gets what.',['stack',[['Certificate','Filed with the state','stamp'],['Partnership agreement','Who does what','shake'],['Subscription agreement','Asking to join','clip']],1]],
['You sign a **subscription agreement** with your finances. You’re not in until the **general partner** signs it.',['stack',[['Certificate','Filed with the state','stamp'],['Partnership agreement','Who does what','shake'],['Subscription agreement','Asking to join','clip']],2]],
{q:'You’re officially a limited partner when:',a:['The general partner accepts your subscription agreement','You mail your check','Your rep signs the forms','The SEC approves you'],x:'The general partner decides who gets in.'},
['Limited partners can vote on big things and see the books. Start **running** the business and you lose your protection.',['pair','lens','See the books','gear','Run it yourself','no']],
['**Real estate** programs range from raw land, the riskiest, to finished buildings with tenants.',['pair','crane','New: riskier','roof','Rented: steadier','vs']],
['**Oil and gas**: exploring for new oil is the riskiest. Buying wells that already produce is the steadiest.',['bars',[['Exploring',6,'Riskiest'],['Near known oil',4,' '],['Producing',2,'Steadiest']],0]],
['**Equipment leasing** buys things like planes and trucks and rents them out.',['one','plane','Equipment leasing',['truck','coins']]],
{sort:'Riskier or steadier?',L:'Riskier',R:'Steadier',items:[['Raw land',0],['Apartments full of tenants',1],['Drilling where nobody has',0],['Wells already pumping',1]],x:'The more proven the income, the lower the risk.'},
['If it closes down, secured lenders go first, then other lenders, then limited partners. The **general partner** is last.',['stack',[['Secured lenders','1st','vault'],['Other lenders','2nd','bank'],['Limited partners','3rd','crowd'],['General partner','Last','p3']],3]],
['There’s almost no market for these. The rep has to be sure the customer can afford to be **stuck**.',['one','maze','Hard to get out']],
['Why join? The business has to make sense on its own. A deal that’s only about **tax breaks** can be thrown out by the IRS.',['weigh','oil','Real business','folder','Tax breaks',-1]],
{q:'Which partnership is riskiest?',a:['Oil and gas exploration','Wells already producing','An apartment building with tenants','Leasing trucks to a grocery chain'],x:'Nobody knows if the oil is there.'}
],['Certificate, partnership agreement, subscription agreement.','You’re in when the general partner signs.','Exploring for oil and raw land are riskiest.','General partner is paid last.']);

ch('private-funds','alt','Hedge funds and private equity','Pools for people who can afford to wait','office','maze',[
['A **hedge fund** is a private pool for wealthy investors. High minimums, high fees, and a **lock-up** when you can’t take money out.',['one','lock','Lock-up']],
['It’s usually a **limited partnership**. The manager is the general partner, and investors are the limited partners.',['pair','p4','Manager: general','crowd','Investors: limited','']],
['It can do things a mutual fund mostly can’t: borrow heavily, short stocks, make big bets.',['hub','maze','Hedge fund',[['bank','Borrows'],['bear','Shorts'],['dice','Big bets']],-1]],
['It isn’t registered like a mutual fund, so there’s **less information** and fewer protections.',['pair','book','Mutual fund: lots','mask','Hedge fund: little','vs']],
['The classic fee is **2 and 20**: 2% a year, plus 20% of any profit.',['num','2 + 20','Yearly fee + share of profit','crown']],
{sort:'Mutual fund or hedge fund?',L:'Mutual fund',R:'Hedge fund',items:[['Cash out any business day',0],['Lock-up period',1],['Open to anyone',0],['Accredited investors',1]],x:'Hedge funds are private, pricey and slow to get out of.'},
['A **fund of funds** puts your money into many hedge funds. More spread out, but you pay **two layers** of fees.',['one','stack3','Fund of funds',['coins','coins']]],
['**Private equity** buys whole companies, fixes them up and sells them years later.',['flow','factory','Bought','tower','Sold','hour','Years']],
['**Venture capital** is the early version. It backs startups, and most of the bets fail.',['one','rocket','Venture capital',['idea','p1']]],
{q:'A retired teacher wants steady income and may need cash. A rep suggests a hedge fund. That’s:',a:['Unsuitable','Fine, hedge funds are safe','Fine if the fee is low','Required to be offered'],x:'Risky, hard to exit and not built for income.'},
{q:'What’s the main drawback of a fund of hedge funds?',a:['Two layers of fees','It holds only one fund','It must be sold daily','It’s limited to Treasuries'],x:'You pay the top fund and every fund inside it.'}
],['Private, for wealthy investors, with lock-ups.','Usually a limited partnership.','2 and 20 is the classic fee.','Illiquid. Wrong if they need the cash.']);

{const T=[['Diversify','Company risk','basket'],['Rebalance','A drifting mix','scale'],['Hedge','Market risk','umb']];
ch('risk','alt','Name that risk','Every way money gets lost','sea','bomb',[
['Two big families. **Systematic** risk hits everyone, like rain on every outdoor shoot in town.',['one','wave','Systematic: everyone'],'It’s also called market risk.'],
['**Non-systematic** risk hits one company, like one lead actor getting sick.',['one','sad','Non-systematic: one']],
['Owning many things, or **diversifying**, only fixes the second kind.',['pair','basket','Diversify','sad','Company risk','']],
{sort:'Can diversifying fix it?',L:'Yes',R:'No',items:[['One company’s CEO quits',0],['The whole market crashes',1],['A drug maker loses a lawsuit',0],['Inflation jumps everywhere',1]],x:'Diversifying handles trouble at one company, not trouble everywhere.'},
['**Capital risk**: you could lose the money you put in. Every investment has some.',['one','wallet','Capital risk',['fire','coins']]],
['**Credit risk**: the borrower can’t pay.',['one','mask','Credit risk']],
['**Interest rate risk**: rates rise and your bond drops. Worst for long bonds.',['seesaw',-1]],
{q:'Which has the most interest rate risk?',a:['A 30-year bond','A 2-year note','A 90-day T-bill','A money market fund'],x:'The longer the bond, the harder it swings.'},
['**Inflation risk**: the same $50 buys less every year. Worst for long bonds and fixed income.',['pair','cash','Same check','bread','Costs more',''],'It’s also called purchasing power risk.'],
['**Reinvestment risk**: rates fall and your payments go back to work for less. **Call risk** is its cousin: you’re paid off early.',['flow','p1','You','bank','New bonds','cash','Same money','coin','Less interest'],'Zero-coupon bonds have none. There are no payments to reinvest.'],
['**Prepayment risk**: homeowners refinance and you’re repaid too soon.',['one','house','Prepayment risk']],
{q:'Rates fall and homeowners refinance. Owners of mortgage-backed securities face:',a:['Prepayment risk','Extension risk','Currency risk','Political risk'],x:'Their money comes back early, when new investments pay less.'},
['**Liquidity risk**: you need to sell and nobody’s buying at a fair price.',['one','maze','Liquidity risk']],
['**Currency risk**: a foreign currency weakens against the dollar.',['one','globe','Currency risk']],
['**Political risk**: a foreign government acts against you. **Legislative risk**: a law changes.',['pair','flag','Political','gavel','Legislative','']],
{q:'A retiree lives on one 30-year bond’s fixed payments. Her biggest worry over time is:',a:['Inflation risk','Currency risk','Political risk','Prepayment risk'],x:'The payment never grows, but prices do.'},
['Three tools. **Diversify** against company risk.',['stack',T,0]],
['**Rebalance** when your mix drifts: sell some of what grew, buy what lagged.',['stack',T,1]],
['**Hedge** against the whole market, like buying index puts.',['stack',T,2]],
{q:'Stocks jumped, and a 60/40 portfolio is now 75/25. Selling some stock to get back to 60/40 is:',a:['Rebalancing','Hedging','Diversifying','Churning'],x:'You’re bringing the mix back to the plan.'}
],['Diversifying fixes company risk only.','Long bonds: most rate and inflation risk.','Rates fall: reinvestment, call and prepayment risk.','Hedge against the market.']);}

ch('match','alt','Right product, right person','How the exam asks it','home','p6',[
['These questions are really about the **person**. Look for four clues.',['tri','hour','How long?','cash','Need cash?','scale','How much risk?'],'The fourth is taxes. A high bracket points to munis.'],
['Needs the money **soon**? Think T-bills, money market funds and short CDs.',['pair','cal','Soon','piggy','Safe and short','']],
['Has **decades**? Think stocks and growth funds. There’s time to ride out the drops.',['pair','plant','Decades','rocket','Growth','']],
{q:'A 26-year-old is investing for retirement and can handle ups and downs. Best fit?',a:['A stock index fund','A money market fund','A 6-month T-bill','A fixed annuity'],x:'Forty years is plenty of time to ride out drops.'},
['Retired and needs **income**? Think high-grade bonds, dividend stocks and preferred.',['pair','p7','Needs income','coins','Bonds, dividends','']],
['In a **high tax bracket**? Think munis, outside the retirement account.',['pair','p4','High bracket','bridge','Munis','']],
['Worried about **inflation**? Think TIPS and stocks. Long fixed bonds are the wrong answer.',['pair','bread','Rising prices','shield','TIPS and stocks','']],
{q:'A couple will buy a house in 8 months. Their down payment belongs in:',a:['Treasury bills','A growth fund','A variable annuity','A limited partnership'],x:'Short, safe and easy to turn into cash.'},
{q:'A surgeon in the top bracket wants safe income in a regular account. Best fit?',a:['High-grade municipal bonds','High-yield corporate bonds','A hedge fund','Zero-coupon corporate bonds'],x:'The top bracket gets the most from tax-free interest.'},
{q:'Which is the most speculative?',a:['Buying short-term calls','Buying a balanced fund','Buying Treasury notes','Buying preferred stock'],x:'The whole premium can be gone in weeks.'},
{q:'A retiree needs her savings to last and prices worry her. Which helps most with inflation?',a:['TIPS','A 30-year fixed corporate bond','A 30-year zero-coupon bond','Cash under the mattress'],x:'TIPS principal rises with prices.'},
{sort:'Good fit for someone who needs cash next month?',L:'Good fit',R:'Bad fit',items:[['Money market fund',0],['Private REIT',1],['Oil partnership',1],['T-bill',0]],x:'If you can’t sell it quickly at a fair price, it’s wrong for short-term money.'},
{q:'Parents want to save for a newborn’s college with federal tax-free growth. Best fit?',a:['A 529 plan','A traditional IRA','A UIT','A fixed annuity'],x:'529 growth is free of federal tax when it pays for school.'}
],['Read the person first: time, cash, risk, taxes.','Soon = T-bills and money market funds.','High bracket = munis, outside an IRA.','Illiquid + needs cash = wrong answer.']);
