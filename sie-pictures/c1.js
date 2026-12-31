/* A chapter: ch(id, group, title, blurb, world, cover, cards, keep)
   A card: [text, picture, small print] or an activity object. In every quiz the first answer is the right one; the page shuffles them. */
const SECTIONS=[['Start here','The words everything else is built on'],['Capital markets','12 exam questions'],['Products and their risks','33 exam questions'],['Trading, accounts and cheating','23 exam questions'],['Rules for people in the business','7 exam questions'],['Final week','Formulas, mix-ups and numbers']];
const GROUPS={start:[0,''],who:[1,'Who’s who'],econ:[1,'The economy'],newsec:[1,'Selling new securities'],stock:[2,'Stocks'],bond:[2,'Bonds'],opt:[2,'Options'],fund:[2,'Funds and annuities'],alt:[2,'Real estate, private deals and risk'],trade:[3,'Trades'],acct:[3,'Accounts'],road:[3,'Rules of the road'],cheat:[3,'Cheating'],lic:[4,''],final:[5,'']};
/* one colour set per group */
const GPAL={start:0,who:1,econ:5,newsec:7,stock:2,bond:3,opt:4,fund:5,alt:6,trade:6,acct:1,road:7,cheat:4,lic:2,final:0};
const COURSE=[];const ch=(id,grp,title,blurb,world,cover,cards,keep)=>COURSE.push({id,grp,sec:GROUPS[grp][0],pal:GPAL[grp],title,blurb,world,cover,cards,keep});

ch('what-is-sie','start','What is the SIE?','What the letters mean and why it’s worth having','school','cap',[
['**SIE** stands for **Securities Industry Essentials**.',['stack',[['Securities','Things you invest in','pie'],['Industry','The business of selling them','tower'],['Essentials','The basics','book']],-1]],
['A **security** is an investment you can buy and sell, like a stock or a bond.',['stack',[['Securities','Things you invest in','pie'],['Industry','The business of selling them','tower'],['Essentials','The basics','book']],0]],
['The **industry** is the firms in the middle. They help companies raise money and help people invest it.',['chain',[['crowd','People with money'],['tower','The industry'],['factory','Companies']],1]],
['**Essentials** means the basics. It’s the entry-level test, the first one people take.',['steps',['The basics','Your job’s exam','Working'],0]],
{q:'What does SIE stand for?',a:['Securities Industry Essentials','Stock Investment Exam','Securities Investor Education','Standard Industry Examination'],x:'Securities: what gets sold. Industry: who sells it. Essentials: the basics.'},
['Why have a test at all? These jobs handle **other people’s savings**. You have to show you know the products and the rules first.',['pair','family','Their savings','rep','Your job','']],
['Before the 1930s there were almost no national rules. Then the market crashed in **1929**, and Congress started writing them.',['line','crash','The crash of 1929'],'You’ll meet those laws in Capital markets. The big ones are from 1933 and 1934.'],
['The test is run by **FINRA**, the private group that polices brokerage firms. The government’s SEC watches over FINRA.',['one','shield','FINRA',['clip','gavel']],'It stands for Financial Industry Regulatory Authority.'],
{q:'Who runs the SIE exam?',a:['FINRA','The SEC','The IRS','The New York Stock Exchange'],x:'FINRA writes it and gives it. The SEC oversees FINRA.'},
['Each job used to have its own long exam, and they all repeated the basics. In **2018** FINRA pulled the basics out into one test. That’s the SIE.',['hub','book','SIE',[['tape','Series 7'],['basket','Series 6'],['tower','Series 79'],['trader','Series 57']],-1]],
['So it’s **half** of a license. The other half is an exam for the job you want.',['stack',[['Series 7','Most investments','tape'],['Series 6','Funds and annuities','basket'],['Series 79','Investment banking','tower'],['Series 57','Trading','trader']],-1],'Most people who sell also take the Series 63, on state law.'],
{sort:'Would this job usually need it?',L:'Needs it',R:'Doesn’t',items:[['Selling mutual funds to clients',0],['Bank teller',1],['Working on stock offerings at an investment bank',0],['Company accountant',1]],x:'If you sell securities, trade them or work on the deals, you need it.'},
['Why it’s worth having: you need a firm behind you for the other exams. For the SIE you **don’t**. You can pass it before anyone hires you.',['pair','key','SIE: on your own','tower','The rest: with a firm','vs']],
['To an employer, that means you know the language, you’re serious, and there’s one less test to pass after you start.',['one','shake','A head start',['trophy','rep']]],
['What it **can’t** do: let you sell anything yet, or promise you a job.',['pair','trophy','You passed','stamp','Not licensed yet','']],
{q:'You pass the SIE with no job lined up. What do you have?',a:['The first half of a license, good for 4 years','A full license to sell stocks','A guaranteed job at a brokerage','Nothing until a firm approves it'],x:'Get hired within 4 years, pass the exam for that job, and you can be registered.'},
['That’s the background. Four topics are on the test, and this app goes through them in order.',['stack',[['Capital markets','Who’s who','city'],['Products','What gets sold','basket'],['Trading and accounts','How it works','tape'],['Rules','For people in the business','gavel']],-1]]
],['SIE = Securities Industry Essentials.','FINRA runs it. It covers the basics every job shares.','It’s half of a license. The other half is your job’s exam.','You can take it before anyone hires you.']);

ch('the-exam','start','The exam itself','What it looks like and how to pass it','office','target',[
['The SIE is **75** questions that count, in **1 hour and 45 minutes**.',['num','75','Questions that count','clock'],'A few extra test questions are mixed in. They don’t count, and you can’t tell which they are.'],
['You need a **70** to pass.',['num','70','To pass','trophy'],'Scores are adjusted a little so that every version of the test is equally hard.'],
['Products and trading make up about three of every four questions. That’s where your time should go.',['bars',[['Capital markets',12,'12'],['Products',33,'33'],['Trading',23,'23'],['Rules',7,'7']],1]],
{q:'Which part of the SIE has the most questions?',a:['Products and their risks','Capital markets','Trading and accounts','Rules for people in the business'],x:'Products is 33 of the 75. Trading is next with 23.'},
['There’s no penalty for guessing. **Answer everything.**',['one','target','Never leave a blank']],
{q:'You have no idea on question 60. You should:',a:['Guess, since there’s no penalty','Leave it blank to be safe','Stop and restart the section','Skip it for good'],x:'A blank is always wrong. A guess has a chance.'},
['It costs $100. Anyone 18 or older can take it, with no job lined up.',['one','dl','18 or older, $100',['p6','coins']]],
['Take it at a test center or online.',['pair','school','Test center','laptop','Online','or']],
['Passing doesn’t license you. A firm still has to **sponsor** you, and you pass a second exam for the job.',['steps',['SIE','Firm sponsors you','Second exam'],2]],
['Your result is good for **4 years**.',['cal','4','years','SIE result']],
['If you miss, you wait **30 days** to try again. From January 19, 2027, that drops to **15**.',['bars',[['Now',30,'30 days'],['From Jan 19',15,'15 days']],1],'After a third miss the wait is 180 days now, and 60 from January 19.']
],['75 questions, 1 hour 45 minutes, 70 to pass.','Products is 33 questions. Trading is 23.','Never leave a blank.','Good for 4 years, but it doesn’t license you.']);

ch('own-or-lend','start','Own it or lend it','Two ideas behind the whole exam','studio','pie',[
['A company needs money. There are only two ways to get it from investors.',['one','factory','Needs money']],
['It can sell slices of itself. A slice of ownership is a **stock**, also called **equity**.',['flow','p1','You','factory','Company','cash','Cash','pie','A slice']],
['Or it can borrow. A loan from investors is a **bond**, also called **debt**.',['flow','p1','You','factory','Company','cash','Loan','coin','Interest']],
['Think of a film. One backer takes a cut of whatever it makes. Another lends the money and gets it back with interest, hit or flop.',['pair','clap','Owner','cash','Lender','or']],
{sort:'Owner or lender?',L:'Owner',R:'Lender',items:[['Buys 10 shares of stock',0],['Buys a $1,000 bond',1],['Gets interest every six months',1],['Votes for the board',0]],x:'Stockholders own. Bondholders lend.'},
['Anything like that you can buy and sell is a **security**. Whoever creates it to raise money is the **issuer**.',['chain',[['factory','Issuer'],['doc','Security'],['p1','Investor']],1]],
['A bond has three parts. **Par** is what it pays back, usually $1,000.',['stack',[['Par','$1,000','coin'],['Coupon','5%','cards'],['Maturity','10 years','cal']],0]],
['The **coupon** is the interest rate. 5% of $1,000 is $50 a year.',['stack',[['Par','$1,000','coin'],['Coupon','5% = $50 a year','cards'],['Maturity','10 years','cal']],1]],
['**Maturity** is the day you get the $1,000 back.',['stack',[['Par','$1,000','coin'],['Coupon','5% = $50 a year','cards'],['Maturity','$1,000 back','cal']],2]],
{q:'A $1,000 bond has a 6% coupon. How much interest does it pay each year?',a:['$60','$6','$600','$1,060'],x:'6% of $1,000 is $60, usually paid as $30 every six months.'},
['**Yield** is what you earn as a percent of what you paid.',['num','$50 ÷ $1,000','= 5% yield','coins']],
['**Liquidity** is how fast something turns into cash at a fair price. A listed stock takes seconds. A building takes months.',['pair','phone','Fast','roof','Slow','vs']],
{sort:'Turns into cash fast?',L:'Fast',R:'Slow',items:[['A listed stock',0],['A house',1],['A Treasury bill',0],['A piece of a private company',1]],x:'Liquid means easy to sell quickly at a fair price.'},
['More possible reward always means more risk. An exam answer that says high return with no risk is wrong.',['bars',[['T-bills',1,' '],['Bonds',2,' '],['Stocks',4,' '],['Options',6,' ']],3]],
['You buy through a **broker-dealer**. As a broker it trades for you. As a dealer it trades for itself.',['pair','rep','Broker: for you','vault','Dealer: for itself','']],
['The licensed person you talk to is a **registered representative**, or rep. A licensed supervisor is a **principal**.',['pair','rep','Rep','boss','Principal',''],'Principal has a second meaning: the original amount of a loan.'],
['And the customer comes before the commission. If an answer helps the rep and hurts the customer, it’s wrong.',['weigh','coin','Commission','p1','Customer',1]],
{q:'Which is true of a bondholder?',a:['They lent money to the issuer','They own part of the company','They vote for the board','They’re promised a share of profits'],x:'A bond is a loan, so a bondholder is a lender.'}
],['Stock means you own. Bond means you lend.','Yearly interest = par × coupon.','More reward always means more risk.','The customer comes before the commission.']);

ch('watchdogs','who','Who’s in charge','The regulators, and who covers you when a firm fails','capitol','city',[
['The **Securities and Exchange Commission**, or SEC, is the federal agency in charge of securities.',['one','city','SEC']],
['It has three jobs: protect investors, keep markets fair, and help companies raise money.',['tri','shield','Protect investors','scale','Keep it fair','factory','Raise money']],
['It checks that the facts were disclosed. It **never approves** an investment.',['one','lens','Checks the facts']],
{q:'The SEC lets a new stock offering go forward. That means the SEC:',a:['Didn’t object to the disclosures','Approves the stock','Guarantees the facts','Thinks it’s low risk'],x:'Saying “the SEC approved this” is illegal.'},
['Below the SEC are the **self-regulatory organizations**, or SROs: the industry policing itself while the SEC watches.',['tree','SEC',[['FINRA','shield'],['MSRB','bridge'],['Cboe','tape'],['NYSE','bell']],-1]],
['**FINRA** polices broker-dealers. It writes rules, examines firms, gives your exam and runs BrokerCheck. It’s private, **not** a government agency.',['tree','SEC',[['FINRA','shield'],['MSRB','bridge'],['Cboe','tape'],['NYSE','bell']],0]],
['The **MSRB** writes the rules for municipal bonds. It doesn’t enforce them. FINRA, the SEC and bank regulators do.',['tree','SEC',[['FINRA','shield'],['MSRB','bridge'],['Cboe','tape'],['NYSE','bell']],1],'Most FINRA rules have an MSRB twin that starts with G, like G-17 for fair dealing.'],
['Exchanges police their own trading. **Cboe** is the one for options.',['tree','SEC',[['FINRA','shield'],['MSRB','bridge'],['Cboe','tape'],['NYSE','bell']],2]],
{sort:'Government or private?',L:'Government',R:'Private',items:[['The SEC',0],['FINRA',1],['The Treasury',0],['The New York Stock Exchange',1]],x:'SROs like FINRA are private. They answer to the SEC.'},
['States have their own securities laws, called **blue-sky laws**.',['one','sky','Blue-sky laws'],'The name comes from crooks selling pieces of the blue sky. NASAA is the group of state regulators.'],
['Three more names to know. The Fed runs money, the Treasury borrows it, and the IRS collects it.',['stack',[['Federal Reserve','Money and rates','bank'],['Treasury','Borrows for the U.S.','city'],['IRS','Collects taxes','folder']],-1]],
{q:'Who writes the rules for municipal bond dealers?',a:['The MSRB','NASAA','SIPC','The OCC'],x:'M is for municipal. It writes the rules, and others enforce them.'},
['Now, what if your brokerage fails? **SIPC** covers up to **$500,000** per customer, including up to **$250,000** in cash.',['one','umb','SIPC: $500,000'],'SIPC is a nonprofit that brokerages pay into. It isn’t a government agency.'],
['SIPC covers a failed **firm**. It doesn’t cover a bad investment.',['pair','tower','Firm fails: yes','bomb','Stock drops: no','']],
['It counts by customer. Your cash and margin accounts are **one** customer. A joint account is a separate one.',['pair','p1','You: one limit','couple','Joint: another',''],'Commodities contracts and fixed annuities aren’t covered.'],
['Firms must tell customers about SIPC when the account opens, and remind them every year.',['pair','mail','At opening','cal','Every year','+']],
['**FDIC** is for bank deposits: up to $250,000 per depositor, per bank, per type of ownership.',['pair','bank','FDIC','tower','SIPC','vs'],'A mutual fund bought at a bank isn’t FDIC-insured. The product matters, not the building.'],
{sort:'Would SIPC cover it?',L:'Covered',R:'Not covered',items:[['Your firm fails and your shares are missing',0],['Your stock drops 80%',1],['$100,000 cash at a failed brokerage',0],['A savings account at a failed bank',1]],x:'SIPC is for failed brokerage firms. Banks are FDIC.'},
{q:'A brokerage fails. A customer had $450,000 in securities and $300,000 in cash there. SIPC covers up to:',a:['$500,000','$250,000','$450,000','$750,000'],x:'$500,000 is the total limit, with no more than $250,000 of it for cash.'}
],['The SEC checks facts. It never approves an investment.','FINRA is private. The MSRB writes muni rules but doesn’t enforce them.','State laws are blue-sky laws.','SIPC: $500,000 total, $250,000 cash, only if the firm fails.']);

{const Y=[['1933','New securities','doc'],['1934','Trading, the SEC','tape'],['1940','Funds and advisers','basket'],['1970','SIPC','umb'],['1988','Insider trading','eye'],['2001','Money laundering','washer']];
ch('laws','who','The laws, one by one','Seven laws, told apart by their dates','capitol','gavel',[
['Seven laws do most of the work. Their dates help you tell them apart.',['stack',Y,-1]],
['The **Securities Act of 1933** covers brand-new securities. Register them, and give buyers the facts in a **prospectus**.',['one','doc','Securities Act, 1933',['factory','stamp']],'Think of it as the paper act: new issues and their paperwork.'],
['The **Securities Exchange Act of 1934** covers what comes after: exchanges, brokers and trading. It **created the SEC**.',['one','bell','Exchange Act, 1934',['trader','tape']],'It also covers margin, proxies and most fraud rules.'],
{sort:'1933 or 1934?',L:'1933',R:'1934',items:[['A company’s first stock sale',0],['Creating the SEC',1],['Trading between investors',1],['The prospectus',0]],x:'’33 is new securities. ’34 is everything after.'},
['1940 brought two laws. The **Investment Company Act** covers mutual funds and their cousins.',['one','basket','Company Act, 1940',['stack3','crowd']]],
['The **Investment Advisers Act** covers people paid for advice. They owe clients a **fiduciary** duty: the client comes first at all times.',['one','scale','Advisers put you first']],
{q:'A firm is paid only for ongoing investment advice. Which law mainly covers it?',a:['Investment Advisers Act of 1940','Securities Act of 1933','Securities Investor Protection Act of 1970','Investment Company Act of 1940'],x:'Advice is the Advisers Act. Funds are the Company Act.'},
['The **Securities Investor Protection Act of 1970** created SIPC.',['one','umb','SIPC, 1970',['tower','p1']]],
['A **1988** law raised the penalties for **insider trading**.',['one','eye','Insider trading, 1988',['whisper','gavel']],'Its full name is the Insider Trading and Securities Fraud Enforcement Act.'],
['The **USA PATRIOT Act** made firms check who their customers are and report dirty money.',['one','washer','PATRIOT Act, 2001',['dl','lens']]],
['States add their own. Being cleared by the SEC doesn’t clear you with a state. Firms, reps and offerings may have to register there too.',['one','sky','State by state'],'Saying a state approved a security is just as illegal as saying the SEC did.'],
{q:'Which law governs the sale of new securities to the public?',a:['Securities Act of 1933','Securities Exchange Act of 1934','Investment Company Act of 1940','Securities Investor Protection Act of 1970'],x:'New issues and the prospectus are 1933.'},
{q:'The SEC was created by the:',a:['Securities Exchange Act of 1934','Securities Act of 1933','USA PATRIOT Act','Investment Advisers Act of 1940'],x:'The 1934 act set up the SEC to police trading.'}
],['1933: new securities. 1934: trading, and the SEC.','1940: one law for funds, one for advisers.','1970: SIPC. 1988: insider trading.','PATRIOT Act: know who your customers are.']);}

ch('players','who','The players','Who does what around a trade','city','crowd',[
['**Retail** investors are everyday people. They get the most protection. **Institutional** investors are banks, insurers and funds.',['pair','p1','Retail','tower','Institutional','vs']],
['**Accredited** investors earn over $200,000 (or $300,000 with a spouse), two years running, or have over $1 million, **not counting the home**.',['num','$1M','Not counting the home','house']],
['A **qualified institutional buyer**, or QIB, is bigger still: an institution with at least $100 million in securities.',['num','$100M','QIB','tower']],
{q:'Who is an accredited investor?',a:['A single person who earned $220,000 in each of the last two years','A person with a $1.5 million home and $50,000 saved','A married couple earning $250,000','Anyone over 21 with a brokerage account'],x:'The bar is over $200,000 alone, $300,000 with a spouse, or $1 million without the home.'},
['An **introducing** broker works with you. A **clearing** broker, also called a carrying firm, holds your money and securities.',['flow','p1','You','vault','Clearing firm','rep','Introducing broker']],
['A **prime broker** does it all for hedge funds.',['hub','tower','Hedge fund',[['vault','Holds assets'],['cash','Lends cash'],['pie','Lends stock']],-1]],
['A **broker-dealer** is paid for trades. An **investment adviser** is paid for advice, usually a percent of the account, and is a **fiduciary**.',['pair','tape','Broker: trades','scale','Adviser: advice','vs'],'A broker-dealer signs up with the SEC, joins FINRA, and registers in the states where it does business.'],
{sort:'Paid for trades or paid for advice?',L:'Broker-dealer',R:'Adviser',items:[['Earns a commission',0],['Charges a percent of the account',1],['Always a fiduciary',1],['Makes a market in a stock',0]],x:'Trades: broker-dealer. Ongoing advice: adviser.'},
['A **municipal advisor** helps a city plan its bonds, and owes the **city** a fiduciary duty.',['pair','p7','Advisor','city','City',''],'One firm generally can’t advise on a bond deal and underwrite it too.'],
['An **underwriter** is an investment bank that sells new securities for the issuer.',['chain',[['factory','Issuer'],['tower','Underwriter'],['crowd','Public']],1]],
['A **trader** buys and sells for the firm. A **market maker** is always ready to do both, using its own money.',['one','trader','Always a price']],
['Behind every trade there’s plumbing. **DTCC** settles stocks and bonds. The **OCC** guarantees options.',['pair','vault','DTCC: stocks','shield','OCC: options','']],
{q:'Who guarantees every listed option?',a:['The OCC','Cboe','DTCC','SIPC'],x:'Cboe is where options trade. The OCC stands behind them.'},
['A **transfer agent** keeps the official list of shareholders. A **custodian** keeps assets safe. A **trustee** looks after them for someone else.',['stack',[['Transfer agent','The list','folder'],['Custodian','Safekeeping','vault'],['Trustee','For someone else','p7']],-1]],
['Most shares are held in **street name**: the firm’s name is on the books, but they’re yours.',['one','street','Street name'],'You’re the beneficial owner. You get the dividends and the votes.'],
{q:'Who keeps the official list of a company’s shareholders?',a:['The transfer agent','The custodian','The market maker','The prime broker'],x:'It also handles lost certificates and helps send out dividends.'}
],['Accredited: $200,000, $300,000 with a spouse, or $1 million without the home.','Advisers are fiduciaries, paid for advice.','DTCC settles stocks and bonds. The OCC guarantees options.','Transfer agent = the list. Custodian = the vault.']);

{const M=[['Primary','Issuer sells','factory'],['Secondary','Investors trade','crowd'],['Third','Listed, traded OTC','laptop'],['Fourth','Institutions direct','tower']];
ch('markets','who','Where trades happen','Four markets, two styles and one dark pool','floor','bell',[
['The **primary market** is brand new, like a car from the factory. The issuer gets the money.',['flow','p1','You','factory','Issuer','cash','Your money','car','New']],
['The **secondary market** is the used car lot. Another investor gets the money, not the company.',['flow','p1','You','p3','Seller','cash','Your money','car','Used']],
{sort:'Primary or secondary?',L:'Primary',R:'Secondary',items:[['Shares bought in a company’s IPO',0],['Shares bought on the NYSE today',1],['A new Treasury bought at auction',0],['A bond bought from another investor',1]],x:'If the issuer gets the money, it’s primary.'},
['An **exchange** works like an auction. Buyers and sellers meet, and the best price wins.',['one','bell','Exchange: auction'],'To be listed, a company has to meet the exchange’s standards.'],
['**Over the counter**, or OTC, is a network of dealers trading from their own shelves. Most bonds trade here.',['one','laptop','OTC: dealers']],
['Some exchanges still have a **physical floor**. Most trading today is **electronic**.',['pair','trader','Floor','laptop','Electronic','']],
['The **third market** is exchange-listed stock traded over the counter, away from the exchange.',['stack',M,2]],
['The **fourth market** is institutions trading directly with each other, with no broker in the middle.',['stack',M,3]],
{q:'An NYSE-listed stock trades over the counter. That’s the:',a:['Third market','Fourth market','Primary market','Dark pool'],x:'Listed, but traded away from the exchange.'},
['A **dark pool** is a private venue that hides big orders until they trade.',['one','pool','Dark pool'],'Show an order to sell 2 million shares and the price drops before you finish.'],
{q:'You buy 100 shares on the New York Stock Exchange. Who gets your money?',a:['The investor who sold them','The company','The SEC','The transfer agent'],x:'That’s the secondary market. The company was paid when the shares were first sold.'},
{q:'Two pension funds trade a block of stock directly, with no broker. That’s the:',a:['Fourth market','Third market','Primary market','Over-the-counter market'],x:'Institution to institution is the fourth market.'}
],['Primary: the issuer gets paid. Secondary: another investor does.','Exchange = auction. OTC = dealers.','Third: listed stock traded OTC. Fourth: institutions direct.','Dark pools hide big orders.']);}

ch('economy','econ','The business cycle','What moves first, and what holds up','city','balloon',[
['The economy breathes in and out. First comes **expansion**: more jobs, more spending.',['cycle',0]],
['Then the **peak**, as good as it gets.',['cycle',1]],
['Then **contraction**. A long one is a **recession**, often described as two quarters in a row of falling output.',['cycle',2]],
['Then the **trough**, the bottom, and it starts again.',['cycle',3]],
{order:'Tap the business cycle in order, starting with growth.',items:['Expansion','Peak','Contraction','Trough'],x:'Expansion, peak, contraction, trough. Then it repeats.'},
['**Leading** indicators move first: stock prices, building permits, new orders, first-time jobless claims.',['steps',['Leading','Coincident','Lagging'],0]],
['**Coincident** ones move with the economy: payrolls and industrial production.',['steps',['Leading','Coincident','Lagging'],1]],
['**Lagging** ones confirm it later: how long people stay unemployed, and the prime rate.',['steps',['Leading','Coincident','Lagging'],2]],
{sort:'Leading or lagging?',L:'Leading',R:'Lagging',items:[['Stock prices',0],['Building permits',0],['The prime rate',1],['How long people stay unemployed',1]],x:'Leading hints at the future. Lagging confirms the past.'},
['**Cyclical** companies ride the economy, like car makers. **Defensive** ones hold steady, like food and medicine.',['pair','car','Cyclical','bread','Defensive','vs']],
['**Growth** companies put their profits back into the business, so they usually pay little or no dividend.',['one','rocket','Growth']],
['**Inflation** is rising prices, tracked by the **Consumer Price Index**, or CPI. It hurts people living on fixed payments the most.',['one','balloon','Inflation'],'Bond interest never rises, so inflation is rough on bonds too.'],
['**Deflation** is falling prices. It sounds nice, but it usually comes with a weak economy and lost jobs.',['line','down','Prices']],
['Two theories. **Keynesians** say government spending drives the economy. **Monetarists** say the money supply does.',['pair','city','Keynesian','coin','Monetarist','vs']],
{q:'Which is a coincident indicator?',a:['Industrial production','Stock prices','Building permits','The prime rate'],x:'It moves at the same time as the economy.'},
{q:'A recession is coming. Which stock usually holds up best?',a:['A grocery chain','A car maker','An airline','A luxury hotel company'],x:'People still buy food. That’s defensive.'}
],['Expansion, peak, contraction, trough.','Leading predicts, coincident confirms, lagging follows.','Cyclical rides the economy. Defensive holds steady.','Inflation is measured by the CPI and hurts fixed payments.']);

{const F=[['Fed funds','Bank to bank','bank'],['Discount rate','Fed to banks','city'],['Broker call','Banks to brokers','tape'],['Prime rate','Banks to top clients','crown']];
ch('fed','econ','What the Fed does','Who sets rates, and who lends to whom','capitol','bank',[
['Who steers the economy? **Monetary policy** is the Fed: money and rates. **Fiscal policy** is Congress and the President: taxes and spending.',['pair','bank','Fed: monetary','city','Congress: fiscal','vs']],
['The Federal Reserve is the country’s central bank. A group called the **FOMC** decides its main moves.',['one','bank','The Fed']],
['Its classic tool is **open market operations**. When the Fed **buys** Treasuries, it hands out cash. More money, **lower** rates.',['flow','bank','The Fed','crowd','Economy','cash','Cash out','doc','Treasuries']],
['When it **sells**, it soaks up cash. Less money, **higher** rates.',['flow','bank','The Fed','crowd','Economy','doc','Treasuries','cash','Cash in']],
{q:'The Fed buys Treasuries. What happens?',a:['More money, lower rates','More money, higher rates','Less money, lower rates','Less money, higher rates'],x:'Buying pays out cash, and more money makes borrowing cheaper.'},
['Lower rates make borrowing cheap. Companies grow, and stock and bond prices tend to rise.',['one','rocket','Rates down']],
['Higher rates cool things off. The Fed raises them to fight inflation.',['one','anchor','Rates up']],
{q:'Inflation is running hot. The Fed would most likely:',a:['Sell Treasuries','Buy Treasuries','Cut the discount rate','Raise taxes'],x:'Selling soaks up money and pushes rates up. Taxes belong to Congress.'},
['Four rates to know. The **federal funds rate** is banks lending to each other overnight.',['stack',F,0]],
['The **discount rate** is the Fed lending to banks.',['stack',F,1]],
['The **broker call rate** is banks lending to brokers, who use it for margin loans.',['stack',F,2]],
['The **prime rate** is banks lending to their best customers.',['stack',F,3]],
{q:'Which rate does the Fed itself charge?',a:['The discount rate','The federal funds rate','The prime rate','The broker call rate'],x:'Fed to bank is the discount rate. Bank to bank is fed funds.'},
['Banks once had to hold back part of their deposits. That **reserve requirement** has been **0%** since 2020.',['num','0%','Reserve requirement','vault'],'Raising it meant less lending. Old books still say 10%.'],
['The Fed also sets **Regulation T**: how much of a stock purchase a broker can lend you.',['one','scale','Regulation T: 50%']]
],['Monetary = the Fed. Fiscal = Congress and the President.','Fed buys: rates down. Fed sells: rates up.','Fed funds: bank to bank. Discount: Fed to bank.','The Fed sets Regulation T.']);}

ch('world-money','econ','Money across borders','GDP, the dollar and trade','harbor','globe',[
['**Gross domestic product**, or GDP, is the value of everything made **inside** the country.',['one','flag','GDP: inside the country',['factory','truck']],'It doesn’t matter who owns the factory. Real GDP takes inflation out.'],
['**Gross national product**, or GNP, counts what the country’s own people and companies make, **anywhere** in the world.',['one','globe','GNP: anywhere']],
{q:'A U.S. company builds cars in Mexico. Those cars count in:',a:['U.S. GNP but not U.S. GDP','U.S. GDP but not U.S. GNP','Both','Neither'],x:'Made outside the borders, by a U.S. company.'},
['An **exchange rate** is what one currency costs in another.',['pair','cash','Dollars','globe','Another currency','=']],
['When the dollar is **strong**, foreign goods and trips are cheap for Americans.',['one','plane','Strong dollar']],
['But U.S. products look expensive overseas, so **exporters** suffer. A **weak** dollar flips it.',['one','ship','Exporters like it weak']],
{sort:'The dollar gets stronger. Who’s happy?',L:'Happy',R:'Not happy',items:[['A family flying to Paris',0],['A store importing Italian shoes',0],['A U.S. farmer selling overseas',1],['A U.S. plane maker with foreign customers',1]],x:'Strong dollar: good for buying abroad, bad for selling abroad.'},
['The **balance of payments** tracks all the money flowing in and out of the country.',['flow','city','U.S.','globe','The world','cash','Money out','bag','Money in']],
['Import more than you export and you have a **trade deficit**.',['weigh','ship','Imports','truck','Exports',-1]],
['Higher U.S. interest rates tend to pull in foreign money, and that lifts the dollar.',['one','magnet','Higher rates pull money in']],
{q:'The dollar gets stronger. Who’s hurt?',a:['U.S. exporters','U.S. tourists abroad','U.S. importers','People buying foreign cars'],x:'U.S. goods now cost more overseas, so exporters sell less.'}
],['GDP: made inside the borders. GNP: made by its people, anywhere.','Strong dollar: imports cheap, exporters hurt.','Trade deficit: more imports than exports.','Higher rates tend to lift the dollar.']);

{const I=[['Revenue','$100 million','cash'],['Costs','−$70 million','factory'],['Interest and tax','−$12 million','city'],['Net income','$18 million','trophy']];
ch('statements','econ','Reading a company','Two reports that tell the story','office','book',[
['Two reports tell a company’s story. The **balance sheet** is a photo of one day. The **income statement** is the movie: a whole quarter or year.',['pair','doc','Photo: one day','camera','Movie: a period','vs']],
['The balance sheet always balances. **Assets = liabilities + equity.**',['balance',[['Assets',90,'factory']],[['Equity',35,'pie'],['Liabilities',55,'bank']],'Assets = liabilities + equity']],
['**Assets** are what it owns. **Current** assets turn into cash within a year. **Fixed** ones, like buildings, don’t.',['pair','cash','Current','factory','Fixed','']],
['**Liabilities** are what it owes. Due within a year is **current**. Bonds due later are **long-term**.',['pair','mail','Current','cards','Long-term',''],'Current assets minus current liabilities is working capital, the money to run on.'],
['**Equity** is what’s left for the owners.',['num','$90M − $55M','= $35 million equity','pie']],
{q:'A company has $80 million in assets and $50 million in liabilities. Shareholders’ equity is:',a:['$30 million','$130 million','$50 million','$80 million'],x:'Assets minus liabilities: 80 − 50 = 30.'},
['The income statement starts with **revenue**, the money from sales.',['stack',I,0]],
['Take away costs, interest and taxes, and you land on **net income**. That’s the profit.',['stack',I,3]],
['**Earnings per share** is that profit divided by the common shares.',['num','$18M ÷ 9M','= $2.00 a share','pie'],'Preferred dividends come out first.'],
['A third report, the **cash flow statement**, tracks the actual cash coming in and going out.',['one','wallet','Cash in, cash out']],
['Public companies report to the SEC. A **10-K** comes once a year and is audited. A **10-Q** comes each quarter.',['pair','book','10-K: yearly','doc','10-Q: quarterly',''],'The SEC proposed letting companies report twice a year instead. It isn’t final.'],
{sort:'Which report shows it?',L:'Balance sheet',R:'Income statement',items:[['What the company owns today',0],['Sales for the year',1],['How much it owes',0],['Last quarter’s profit',1]],x:'Balance sheet: one day. Income statement: a period.'},
{q:'Which report shows whether a company made a profit last year?',a:['The income statement','The balance sheet','The prospectus','The proxy statement'],x:'Profit happens over time, so it’s in the movie, not the photo.'}
],['Balance sheet = one day. Income statement = a period.','Assets = liabilities + equity.','Earnings per share = profit ÷ common shares.','10-K yearly, 10-Q quarterly.']);}

ch('going-public','newsec','Taking a company public','From first filing to first trade','city','mic',[
['The first time a company sells stock to the public is its **initial public offering**, or IPO.',['one','mic','IPO']],
['Selling more **new** shares later is a **follow-on**. If existing owners sell theirs, it’s a **secondary**, and the money goes to them.',['pair','factory','Follow-on','p4','Secondary','vs']],
{q:'A founder sells her own shares in a registered public offering. That’s a:',a:['Secondary offering','Follow-on offering','Initial public offering','Private placement'],x:'Her shares, her money. The company gets nothing.'},
['First, the company files a **registration statement** with the SEC.',['steps',['File','Cool off','Go effective'],0]],
['Then comes a **cooling-off period** of at least **20 days**. No sales and no money yet.',['cal','20','days','Cooling off']],
['While you wait, reps can hand out a **red herring**: the early prospectus, with no final price.',['one','fish','Red herring'],'The name comes from the red warning printed on it.'],
['Customers can say they’re interested. An **indication of interest** isn’t an order, and nobody is bound by it.',['flow','p1','Customer','rep','Rep','phone','“I’m interested”']],
['A **tombstone** ad is fine too. Just the bare facts: who, what and how much.',['one','news','Tombstone ad']],
{sort:'Allowed during the cooling-off period?',L:'Yes',R:'No',items:[['Share the red herring',0],['Take a deposit',1],['Write down that a client is interested',0],['Take an order',1]],x:'Information is fine. Money and orders have to wait.'},
['Once the SEC declares it **effective**, sales start.',['steps',['File','Cool off','Go effective'],2]],
['Every buyer gets the **final prospectus**, which has the price.',['one','doc','Final prospectus'],'Nobody may mark it up or highlight it. For a newly listed stock, firms keep delivering it for 25 days.'],
{order:'Put a public offering in order.',items:['File with the SEC','Share the red herring','SEC declares it effective','Deliver the final prospectus'],x:'File, cool off, go effective, then sell with the final prospectus.'},
['A **summary prospectus** is a short version. A **free writing prospectus** is any other written pitch, like a slide deck, and it points to the real one.',['pair','clip','Summary','laptop','Free writing','']],
{q:'A rep tells a customer an IPO is safe because the SEC approved it. That is:',a:['Illegal','Fine if the offering is effective','Fine if a principal agrees','Required'],x:'The SEC never approves or endorses a security.'},
['The offering has to clear **state** blue-sky rules too, unless it’s exempt. Stock listed on a national exchange is.',['one','sky','State rules']],
['A **shelf registration** lets a company register now and sell bit by bit for up to **3 years**, whenever the market looks good.',['cal','3','years','Shelf registration']],
['Each product has its own booklet of facts.',['stack',[['Stocks and funds','Prospectus','doc'],['Municipal bonds','Official statement','bridge'],['529 plans','Program disclosure','cap'],['Private deals','Offering memo','lock'],['Options','Options disclosure','clip']],-1]],
{q:'Which document goes with a new municipal bond?',a:['Official statement','Prospectus','Form D','Red herring'],x:'City officials, official statement.'}
],['File, cool off at least 20 days, go effective.','Red herring: no final price. Interest isn’t an order.','Follow-on: company’s money. Secondary: the owners’ money.','Stock gets a prospectus. Munis get an official statement.']);

ch('underwriting','newsec','Who takes the risk','How banks sell a new issue','floor','tower',[
['An **underwriter** sells the issue. In a **firm commitment** it buys everything, so unsold shares are its problem.',['flow','factory','Issuer','tower','Underwriter','doc','All the shares','cash','Paid now']],
['In **best efforts** it only tries. Unsold shares go back to the issuer.',['flow','factory','Issuer','tower','Underwriter','doc','Some shares','doc','Unsold ones']],
{q:'An underwriter buys the whole issue and takes the risk on unsold shares. This is:',a:['Firm commitment','Best efforts','All-or-none','Mini-max'],x:'All-or-none and mini-max are kinds of best efforts.'},
['**All-or-none**: sell every share, or call it off and refund everyone.',['num','100%','Or everyone gets a refund','target']],
['**Mini-max**: reach a minimum first, then keep going up to a maximum.',['bars',[['Minimum',4,'Deal is on'],['Maximum',7,'Stop here']],0],'In both, the money waits in escrow, held by a bank.'],
['In a **standby** deal, the bank buys whatever shareholders leave behind in a rights offering.',['one','chute','Standby: a safety net']],
{sort:'Who’s stuck with unsold shares?',L:'The underwriter',R:'The issuer',items:[['Firm commitment',0],['Best efforts',1],['Standby',0],['Mini-max',1]],x:'Firm commitment and standby put the bank’s own money at risk.'},
['Big deals need a team. A **syndicate** is a group of banks sharing the risk, led by a **manager**.',['chain',[['factory','Issuer'],['tower','Syndicate'],['mega','Selling group'],['crowd','Public']],1]],
['A **selling group** helps find buyers. It earns a fee but takes no risk.',['chain',[['factory','Issuer'],['tower','Syndicate'],['mega','Selling group'],['crowd','Public']],2]],
['The bank’s cut is the **spread**. The public pays $20, the issuer gets $18.60, so the spread is $1.40.',['bars',[['Issuer gets',18.6,'$18.60'],['Public pays',20,'$20.00']],1]],
['The spread splits three ways. The **selling concession** is the biggest piece, and it goes to whoever makes the sale.',['stack',[['Manager’s fee','Runs the deal','p4'],['Underwriting fee','Takes the risk','shield'],['Selling concession','The biggest slice','mega']],2]],
{q:'An issue is offered at $25 and the issuer receives $23.50. The spread is:',a:['$1.50','$48.50','$25','$23.50'],x:'Public price minus what the issuer gets.'},
['If the price sags after the deal, the underwriter may place a **stabilizing bid**, at or below the offering price.',['one','anchor','Stabilizing bid'],'Regulation M sets the limits, so nobody rigs the price during an offering.'],
['Firms must tell customers about a stake in the deal, such as underwriting it or being controlled by the issuer.',['one','eye','Disclose the conflict']],
['And a company can’t pay a firm to make a market in its stock.',['pair','cash','Payment','trader','Market maker','no']]
],['Firm commitment: the underwriter’s risk. Best efforts: the issuer’s.','All-or-none: full sale or refunds. Mini-max: reach a minimum.','Spread = public price − what the issuer gets.','Selling concession = the biggest slice. Selling group = no risk.']);

ch('exempt','newsec','Skipping registration','Deals that never go to the SEC','office','key',[
['Some securities never register, because of **what** they are.',['stack',[['Treasuries','','city'],['Municipal bonds','','bridge'],['Bank and nonprofit issues','','bank'],['Commercial paper','270 days or less','doc']],-1]],
['**Exempt** means no registration. It never means exempt from the **fraud** laws.',['one','siren','Lying is still illegal']],
['Other deals skip it because of **how** they’re sold. A **private placement** goes quietly to select investors. Startups use it all the time.',['one','lock','Private placement'],'The rule is Regulation D. The booklet is a private placement memorandum.'],
['**Rule 506(b)**: no advertising. Unlimited accredited investors, plus up to **35** others.',['num','35','506(b): no ads','lock']],
['**Rule 506(c)**: advertise all you want, but every buyer must be a **verified** accredited investor.',['one','mega','506(c): ads allowed']],
{sort:'506(b) or 506(c)?',L:'506(b)',R:'506(c)',items:[['Runs ads on social media',1],['Allows up to 35 non-accredited buyers',0],['Must verify every buyer',1],['No advertising at all',0]],x:'(b) is quiet. (c) is loud, but only for verified accredited investors.'},
['Tell the SEC with a short notice, **Form D**, within **15 days** of the first sale.',['cal','15','days','Form D']],
['**Regulation A** is a lighter way to go public, for smaller deals.',['num','$75M','Regulation A, Tier 2','rocket'],'Tier 1 goes up to $20 million.'],
['**Rule 147** is the local option. Sell only to people in your own state.',['one','flag','Rule 147: one state',['shop','house']],'Buyers can’t resell to someone out of state for 6 months.'],
['**Rule 144A** lets unregistered securities be resold to big institutions, the QIBs.',['one','tower','Rule 144A: to QIBs']],
['**Regulation S** covers sales made outside the United States.',['one','globe','Regulation S: offshore']],
{q:'Unregistered securities can be resold among large institutions under:',a:['Rule 144A','Regulation S','Rule 147','Regulation T'],x:'144A is for qualified institutional buyers with $100 million or more in securities.'},
{q:'Which has to register with the SEC before it’s sold?',a:['A new stock advertised to the public nationwide','A Treasury bond','A city’s revenue bond','90-day commercial paper'],x:'The other three are exempt because of what they are.'}
],['Exempt from registration, never from fraud.','506(b): no ads, up to 35 others. 506(c): ads, accredited only.','Form D: 15 days after the first sale.','147: one state. 144A: to QIBs. Reg S: outside the U.S.']);
