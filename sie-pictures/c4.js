/* SECTION 4: rules for people in the business, then the final week */
ch('license','lic','Getting your license','Who needs one, and how you get it','office','finger',[
['If you recommend, sell or take orders, you must be **registered**. Unregistered staff can’t discuss investments at all.',['pair','stamp','Registered','p1','Not registered','vs'],'A firm that lets an unregistered person sell gets in trouble too.'],
{sort:'Can an unregistered assistant do it?',L:'Yes',R:'No',items:[['Take a message and pass it on',0],['Take an order',1],['Set up a meeting',0],['Say which fund looks good',1]],x:'Clerical work is fine. Anything that sounds like selling isn’t.'},
['Passing the SIE isn’t enough. A firm must **sponsor** you, and you pass a second exam.',['steps',['SIE','Firm sponsors you','Second exam'],2],'The common next ones: Series 7 for most products, Series 6 for funds and annuities, Series 24 for supervisors.'],
['The SIE is good for **4 years**.',['cal','4','years','SIE result']],
['Firms check your background and send your **fingerprints** to the FBI.',['one','finger','Fingerprints'],'They also confirm your past jobs and search public records, all within 30 days of filing your paperwork.'],
['Most reps also register in each **state** where they have customers. That usually takes one more exam.',['one','flag','State by state',['sky','stamp']],'It’s the Series 63. Advisers take the 65 or 66.'],
{q:'A rep in Oregon gets a new customer who lives in Texas. The rep usually has to be registered in:',a:['Both states','Oregon only','Texas only','Neither, federal law covers it'],x:'It goes by where the customer lives as well as where the rep works.'},
['Every year by **December 31** you do FINRA’s training, the **Regulatory Element**. Your firm’s own is the **Firm Element**.',['cal','31','December','Regulatory Element'],'Miss it and you’re inactive: no selling and no commissions until it’s done.'],
{sort:'Which training is it?',L:'Regulatory Element',R:'Firm Element',items:[['Written by FINRA',0],['Written by your firm',1],['Due by December 31',0],['Based on what your firm sells',1]],x:'FINRA writes one. Your firm writes the other. Both happen every year.'},
['Leave the business and your licenses last **2 years**, or up to **5** with FINRA’s maintenance program.',['bars',[['On your own',2,'2 yrs'],['With the program',5,'5 yrs']],1]],
['A firm can’t just **park** your license there. You have to really be working in the business.',['pair','car','Parked license','stamp','Real job','no']],
{q:'You passed the SIE but have no firm. You can:',a:['Do no securities business yet','Sell mutual funds only','Take orders but not recommend','Sell to family'],x:'The SIE alone never registers you.'}
],['Recommend, sell or take orders: you must be registered.','SIE, then a sponsor, then a second exam.','Regulatory Element: every year by December 31.','Licenses last 2 years after you leave, 5 with the program.']);

{const H=[['Felony','Any charge','cuffs'],['Money crime','Even a misdemeanor','thief'],['Bankruptcy','Last 10 years','tomb'],['Unpaid lien or judgment','Yes','gavel']];
ch('u4','lic','Your permanent record','U4, U5 and what gets you thrown out','court','clip',[
['**Form U4** when you join. **Form U5** when you leave. U4 is “for” the job. U5 is “bye.”',['pair','key','U4: join','car','U5: leave','']],
['The U4 asks about your last **10 years** of jobs, your last **5** of addresses, and any trouble.',['stack',[['Jobs','10 years','case'],['Addresses','5 years','house'],['Trouble','Charges, debts, complaints','siren']],-1]],
['Something changed? Update the U4 in **30 days**, or **10** if it could disqualify you. The U5 is due in 30.',['cal','30','days','U4 updates, U5']],
['What has to go on it?',['stack',H,-1],'Unpaid means still owed. A paid-off lien isn’t reported.'],
{sort:'Does it go on your U4?',L:'Report it',R:'Leave it off',items:[['A felony charge',0],['A speeding ticket',1],['Bankruptcy 4 years ago',0],['A divorce',1]],x:'Felony charges, money crimes, bankruptcy in the last 10 years, unpaid liens.'},
['**Leaving something out** is its own violation, even if the thing itself was minor.',['one','ghost','Left it off',['clip','lens']]],
['**BrokerCheck** is the free public record of every broker and firm.',['one','lens','BrokerCheck'],'It shows jobs, licenses, complaints and discipline, never your home address. Firms remind customers about it once a year.'],
['Any **felony conviction in the last 10 years** locks you out. That’s **statutory disqualification**.',['cal','10','years','Locked out'],'So does a misdemeanor about money, being barred, or lying on the U4.'],
{q:'Which one disqualifies a person from working at a broker-dealer?',a:['A felony conviction 6 years ago','A speeding ticket last year','A bankruptcy 3 years ago','A divorce'],x:'Bankruptcy gets reported, but it doesn’t disqualify you.'},
{q:'A rep leaves a firm. The firm must file:',a:['Form U5 within 30 days','Form U4 within 10 days','Form D within 15 days','Form CRS within 30 days'],x:'U5 is “bye.”'},
['The firm sends you a copy of the U5 too. FINRA can still come after you for **2 years** after you leave.',['steps',['You leave','U5 filed','Still on the hook'],2]],
{q:'A rep is arrested and charged with a felony. The U4 must be updated within:',a:['10 days, since it could disqualify him','60 days','1 year','Only if he’s convicted'],x:'The charge itself is reportable. A conviction would mean disqualification.'}
],['U4 = join. U5 = leave, 30 days.','Update in 30 days, or 10 if it could disqualify you.','Felony conviction: out for 10 years.','Bankruptcy gets reported, but doesn’t disqualify you.']);}

ch('side-deals','lic','Side jobs, gifts and politics','What you have to tell your firm','town','gift',[
['A weekend job? That’s an **outside business activity**. Give your firm **written notice first**.',['one','clap','Side job: notice']],
['A side deal in securities is a **private securities transaction**. Written notice, plus **approval** if you’re paid. In secret, it’s **selling away**.',['one','mask','Selling away'],'On October 25, 2027, one new rule, 3290, replaces the two that cover side work now.'],
{q:'A registered rep wants to sell real estate on weekends. She must:',a:['Give written notice first','Do nothing, it isn’t securities','Ask the SEC','Quit'],x:'It’s an outside business activity under Rule 3270.'},
{sort:'Notice only, or notice and approval?',L:'Notice',R:'Notice and approval',items:[['Weekend bartending',0],['Selling a friend’s startup shares for a fee',1],['Teaching a paid film class',0],['Raising money for an oil deal for a cut',1]],x:'Securities plus pay means the firm has to say yes.'},
['Gifts to people at other firms: **$300** per person per year. It was $100 until March 2026.',['num','$300','Per person, per year','gift'],'The muni limit is $300 too. Small logo items like pens don’t count.'],
['Take a client to a game and **sit with them**: entertainment. Hand over the tickets and stay home: a gift.',['pair','crowd','You go: fine','gift','You don’t: gift','vs']],
['In the municipal bond business, donate up to **$250** per election to an official you can vote for. Go over and your firm loses that city’s business for **2 years**.',['num','$250','Then a 2-year ban','city'],'Firms report these donations to the MSRB every quarter.'],
{q:'A muni banker gives $500 to the mayor she votes for. Her firm:',a:['Can’t do that city’s bond business for 2 years','Pays a small fine','Has nothing to worry about','Must return the last bond fee'],x:'Over $250 triggers the ban. It lasts two years.'},
['Fund companies can’t reward you with vacations and prizes.',['pair','plane','Prize trip','lock','Not allowed',''],'Small gifts, meals and real training meetings are fine. A sales contest for one product isn’t.'],
{sort:'OK or over the line?',L:'OK',R:'Over the line',items:[['A $90 gift basket to a trader at another firm',0],['A $400 watch to a trader at another firm',1],['Dinner you attend with a client',0],['A fund company’s Hawaii prize for your sales',1]],x:'$300 a year for gifts. No prize trips.'},
{q:'You buy a client two $250 concert tickets and don’t go. That is:',a:['A gift over the limit','Business entertainment','Fine, it’s under $300 each','Fine if you tell her first'],x:'You didn’t attend, so it’s a $500 gift to one person.'}
],['Side job: written notice first. Paid side deal: approval too.','Gifts: $300 per person per year.','Muni donations: $250, or a 2-year ban.','You’re there = entertainment. You’re not = a gift.']);

{const P=[['Censure','A formal warning','page2'],['Fine','Money','cash'],['Suspend','Time out','hour'],['Bar','Out for good','door'],['Prison','Not FINRA','jail']];
ch('trouble','lic','When something goes wrong','Complaints, arbitration and discipline','court','gavel',[
['A **complaint** is anything in **writing**, email included. It goes to a principal.',['page','Email','Counts as writing'],'Even a firm with no complaints has to keep a file that says so.'],
{q:'Which counts as a complaint the firm must log?',a:['An angry text message about a trade','A grumble on the phone','A sigh in the lobby','A low rating of the coffee'],x:'It has to be written. Texts and emails count.'},
['Serious complaints like theft or forgery get reported to FINRA in **30 days**. The rest go in a report each quarter.',['pair','siren','Serious: 30 days','cal','The rest: quarterly','vs']],
['**Arbitration** is final and binding. **Mediation** isn’t, unless both sides agree.',['pair','gavel','Arbitration: final','shake','Mediation: optional','vs']],
['**$50,000** or less gets one arbitrator and a shortcut. File within **6 years**.',['num','$50,000','Or less: simplified','gavel']],
['Sign the U4 and you agree to **arbitrate** with your firm. Customers agree when they sign the account form.',['pair','clip','Reps: the U4','p1','Clients: the form',''],'You can still take a discrimination claim to court.'],
{sort:'Arbitration or mediation?',L:'Arbitration',R:'Mediation',items:[['The decision is final',0],['Someone helps you settle',1],['A panel decides who wins',0],['You can walk away',1]],x:'An arbitrator decides. A mediator only helps.'},
['If FINRA asks for records or testimony, you **have** to answer. That’s Rule 8210. Ignore it and you can be barred.',['one','mail','You have to answer',['folder','gavel']]],
['FINRA can **censure, fine, suspend or bar** you. It can’t send you to prison.',['stack',P,4]],
{q:'Which can FINRA NOT do?',a:['Send you to prison','Fine you','Suspend you','Bar you'],x:'It’s a private organization. Criminal cases go to the government.'},
['See something off, like a coworker living far beyond his pay? Report it. Don’t investigate it yourself.',['one','rflag','Red flag',['car','sly']]],
['You can appeal: first to FINRA’s own council, then the **SEC**, then a federal court.',['steps',['FINRA','SEC','Federal court'],1]],
{q:'You notice a coworker’s client statements going to a P.O. box he controls. You should:',a:['Tell a supervisor or compliance','Confront him','Follow him after work','Wait and see'],x:'Report it, and let the people with that job look into it.'}
],['Written = a complaint. It goes to a principal.','Arbitration binds. $50,000 or less is simplified.','Always answer a FINRA request.','FINRA can bar you. It can’t jail you.']);}

ch('formulas','final','The formulas','Every bit of math worth knowing','school','scale',[
['Most of the math is one move: **what you got ÷ what you paid**.',['num','Got ÷ paid','That’s a yield','scale']],
['**Current yield** = yearly interest ÷ price.',['num','$60 ÷ $1,200','= 5%','doc']],
{q:'A bond pays $45 a year and trades at $900. Current yield:',a:['5%','4.5%','20%','9%'],x:'$45 ÷ $900 = 5%.'},
['**Dividend yield** = yearly dividend ÷ price. Quarterly? Times 4 first.',['num','$2 ÷ $50','= 4%','coins']],
{q:'A stock at $30 pays 30 cents a quarter. Dividend yield:',a:['4%','1%','3%','10%'],x:'30¢ × 4 = $1.20. $1.20 ÷ $30 = 4%.'},
['**After-tax yield** = yield × what you keep. **Tax-equivalent** = muni yield ÷ what you keep.',['pair','cash','Taxable: multiply','bridge','Muni: divide','']],
{q:'A muni yields 4.2%. In a 30% bracket, the tax-equivalent yield is:',a:['6%','2.94%','4.2%','5.46%'],x:'4.2% ÷ 70% = 6%.'},
['**POP** = NAV ÷ (1 − sales charge).',['num','$9.20 ÷ 0.92','= $10.00','basket']],
{q:'NAV is $14.25 and the sales charge is 5%. POP:',a:['$15.00','$14.96','$13.54','$14.30'],x:'$14.25 ÷ 0.95 = $15.00.'},
['Options breakeven: **calls add, puts subtract**.',['pair','bull','Call: strike + premium','bear','Put: strike − premium','']],
{q:'You buy a 65 put for 4. Breakeven:',a:['61','69','65','4'],x:'Puts subtract: 65 − 4.'},
{q:'You sell an 80 put for 6. The most you can lose on one contract is:',a:['$7,400','$600','$8,000','Unlimited'],x:'The stock can only fall to zero: (80 − 6) × 100.'},
['Margin: **equity = value − debt**. Then divide by the value.',['num','$8,000 ÷ $18,000','= 44% equity','bank']],
{q:'An account holds $20,000 of stock and owes $14,000. Equity is:',a:['30%','70%','25%','43%'],x:'$6,000 ÷ $20,000 = 30%. Above the 25% minimum.'},
['**Conversion**: par ÷ conversion price = shares. Then shares × stock price = what they’re worth.',['num','$1,000 ÷ $25','= 40 shares','key']],
{q:'A $1,000 bond converts at $25 and the stock is at $30. The shares are worth:',a:['$1,200','$1,000','$750','$30'],x:'40 shares × $30 = $1,200.'},
['**Total return** = (income + price change) ÷ what you paid.',['num','($1 + $4) ÷ $25','= 20%','trophy']],
{q:'Bought at $20, paid $1 in dividends, now $18. Total return:',a:['−5%','−10%','5%','−15%'],x:'$1 − $2 = −$1. −$1 ÷ $20 = −5%.'}
],['Yield = got ÷ paid.','Taxable: multiply by what you keep. Muni: divide.','POP = NAV ÷ (1 − charge).','Calls add, puts subtract.']);

ch('mix-ups','final','Easy to mix up','Pairs the exam loves to swap','studio','puzzle',[
['The exam likes to hand you the right idea with the **wrong twin’s name** on it. Learn these in pairs.',['pair','p3','One twin','p3','The other','?']],
{sort:'1933 or 1934?',L:'1933',R:'1934',items:[['New issues',0],['Created the SEC',1],['Prospectus',0],['Exchanges and brokers',1]],x:'’33 is the birth of a security. ’34 is its life.'},
{sort:'SIPC or FDIC?',L:'SIPC',R:'FDIC',items:[['A failed brokerage',0],['A failed bank',1],['$500,000, with $250,000 for cash',0],['$250,000 per depositor',1]],x:'S for securities. D for deposits.'},
{sort:'Fed funds or discount rate?',L:'Fed funds',R:'Discount rate',items:[['Bank to bank',0],['Fed to bank',1],['Overnight between banks',0],['Set by the Fed directly',1]],x:'Fed funds isn’t charged by the Fed.'},
{sort:'Follow-on or secondary?',L:'Follow-on',R:'Secondary',items:[['The company sells new shares',0],['The founder sells her shares',1],['The company gets the money',0],['The company gets nothing',1]],x:'Follow the money.'},
{sort:'Treasury stock or Treasuries?',L:'Treasury stock',R:'Treasuries',items:[['Shares a company bought back',0],['Loans to the government',1],['No vote, no dividend',0],['Bills, notes and bonds',1]],x:'One is a company’s own shares. The other is government debt.'},
{sort:'Rights or warrants?',L:'Rights',R:'Warrants',items:[['Weeks',0],['Years',1],['Below market',0],['Above market',1]],x:'Rights are short and cheap.'},
{sort:'STRIPS or receipts?',L:'STRIPS',R:'Receipts',items:[['Backed directly by the U.S.',0],['Made by a bank or broker',1]],x:'Same shape, different backing.'},
{sort:'Prepayment or reinvestment risk?',L:'Prepayment',R:'Reinvestment',items:[['Homeowners refinance',0],['Coupons go back to work at lower rates',1]],x:'Both show up when rates fall.'},
{sort:'ETF or ETN?',L:'ETF',R:'ETN',items:[['Owns a basket',0],['A bank’s promise',1],['Has credit risk of the issuer',1],['A kind of fund',0]],x:'F for fund. N for note, and a note is debt.'},
{sort:'Letter of intent or rights of accumulation?',L:'Letter of intent',R:'Accumulation',items:[['13 months to get there',0],['No deadline',1],['Promises to invest more',0],['Counts what you already own',1]],x:'One looks ahead. The other looks back.'},
{sort:'Exercise or assignment?',L:'Exercise',R:'Assignment',items:[['The buyer decides',0],['The seller gets picked',1]],x:'Owners exercise. Writers are assigned.'},
{sort:'Limit or stop?',L:'Limit',R:'Stop',items:[['“This price or better”',0],['Turns into a market order',1],['May never fill',0],['Protects a gain or caps a loss',1]],x:'Limits control price. Stops pull a trigger.'},
{sort:'Churning or reverse churning?',L:'Churning',R:'Reverse churning',items:[['Too many trades',0],['Yearly fee, no trades',1]],x:'Both charge for something you didn’t need.'},
{sort:'CTR or SAR?',L:'CTR',R:'SAR',items:[['Cash over $10,000',0],['Suspicious, $5,000 or more',1],['Within 15 days',0],['Within 30 days',1]],x:'C for cash. S for suspicious.'},
{sort:'Confirmation or statement?',L:'Confirmation',R:'Statement',items:[['After each trade',0],['At least every quarter',1],['Says agent or principal',0],['Lists everything you hold',1]],x:'One trade, or the whole account.'},
{sort:'U4 or U5?',L:'U4',R:'U5',items:[['Joining a firm',0],['Leaving a firm',1],['Update when your address changes',0],['Says why you left',1]],x:'U4 is “for” the job. U5 is “bye.”'}
],['’33 new issues, ’34 trading.','ETF owns things. ETN is a promise.','Limit = price. Stop = trigger.','CTR = cash. SAR = suspicious.']);

ch('numbers','final','Numbers to lock in','Say it before you flip it','floor','lock',[
{flip:'T+1',b:'When most trades settle'},{flip:'20 days',b:'Shortest cooling-off period for a new offering'},{flip:'270 days',b:'Longest commercial paper that skips registration'},{flip:'35',b:'Most non-accredited investors in a 506(b) deal'},{flip:'$200,000 / $300,000 / $1 million',b:'Accredited investor: income alone / with a spouse / net worth without the home'},{flip:'$500,000 / $250,000',b:'SIPC: total / cash'},{flip:'7 days',b:'A mutual fund must pay you after you sell back'},{flip:'8.5%',b:'Top mutual fund sales charge'},{flip:'0.25%',b:'Most a no-load fund can charge in 12b-1 fees'},{flip:'13 months',b:'Letter of intent'},{flip:'90%',b:'Taxable income a REIT must pay out'},{flip:'50% / 25% / 30%',b:'Reg T deposit / long maintenance / short maintenance'},{flip:'$2,000',b:'Minimum to open a margin account'},
{q:'Which number is the wash sale window, before and after?',a:['30 days','20 days','60 days','90 days'],x:'30 days on each side of the sale.'},
{flip:'15 days',b:'Return the options agreement, or file Form D after the first sale'},{flip:'6 months / 1%',b:'Rule 144: how long to hold / how much insiders can sell every 90 days'},{flip:'More than $10,000',b:'Cash in a day: file a CTR'},{flip:'$5,000',b:'Suspicious: file a SAR within 30 days'},{flip:'59½ / 73',b:'Penalty ends / required withdrawals start'},{flip:'60 days',b:'To finish an IRA rollover'},{flip:'90 days',b:'Account freeze for freeriding'},{flip:'25',b:'More retail investors than this in 30 days needs approval first'},{flip:'8 a.m. to 9 p.m.',b:'Cold calls, in the customer’s time zone'},{flip:'3 / 4 / 6 years',b:'Keep emails and tickets / complaints / ledgers'},{flip:'3× / $5 million / 20 years',b:'Insider trading: civil / criminal fine / prison'},{flip:'$300',b:'Yearly gift limit'},{flip:'$250',b:'Political donation limit in the muni business'},{flip:'30 days / 10 days',b:'U4 updates / if it could disqualify you'},{flip:'2 years / 5 years',b:'Licenses last after you leave / with the maintenance program'},{flip:'BBB- / Baa3',b:'Lowest investment grade: S&P / Moody’s'},
{q:'A letter of intent gives a fund investor how long?',a:['13 months','12 months','90 days','6 months'],x:'13 months, and it can reach back 90 days.'}
],['Settle T+1. Cool off 20 days.','CTR over $10,000. SAR $5,000.','50, 25, 30 for margin.','59½ and 73 for retirement.']);
if(typeof module!=='undefined')module.exports={COURSE,SECTIONS,GROUPS};
