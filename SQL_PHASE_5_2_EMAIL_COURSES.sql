-- Phase 5.2: Email Courses Tables
-- Creates the schema for automated email course sequences

-- 1. Email Courses Table
CREATE TABLE email_courses (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  email_count INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Course Emails Table
CREATE TABLE course_emails (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES email_courses(id) ON DELETE CASCADE,
  sequence INTEGER NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  delay_hours INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Course Enrollments Table
CREATE TABLE course_enrollments (
  id BIGSERIAL PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  course_id BIGINT NOT NULL REFERENCES email_courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ DEFAULT NULL,
  current_email_index INTEGER DEFAULT 0,
  UNIQUE(lead_id, course_id)
);

-- 4. Course Email Logs Table (Delivery Tracking)
CREATE TABLE course_email_logs (
  id BIGSERIAL PRIMARY KEY,
  enrollment_id BIGINT NOT NULL REFERENCES course_enrollments(id) ON DELETE CASCADE,
  course_email_id BIGINT NOT NULL REFERENCES course_emails(id) ON DELETE CASCADE,
  sent_at TIMESTAMPTZ DEFAULT NOW(),
  opened_at TIMESTAMPTZ DEFAULT NULL
);

-- Insert 5 Email Courses
INSERT INTO email_courses (title, slug, description, category, email_count) VALUES
  ('Tax Compliance 101', 'tax-compliance-101', 'Master Ghana tax deadlines, requirements, and avoid costly penalties', 'tax', 4),
  ('Bookkeeping Basics', 'bookkeeping-basics', 'Learn proper bookkeeping setup and maintain accurate financial records', 'bookkeeping', 4),
  ('Payroll Mastery', 'payroll-mastery', 'Calculate PAYE, SSNIT contributions accurately and stay compliant', 'payroll', 4),
  ('VAT Registration & Management', 'vat-registration-management', 'Understand VAT registration, calculations, and filing requirements', 'vat', 3),
  ('Year-End Tax Planning', 'year-end-tax-planning', 'Minimize your tax bill legally and plan strategically for the next year', 'year-end', 4);

-- Tax Compliance 101 Emails
INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 1, 'Ghana Tax Deadlines You Can''t Afford to Miss',
'<h2>Email 1 of 4: Ghana Tax Deadlines You Can''t Afford to Miss</h2>
<p>Hi,</p>
<p>Missing a single Ghana tax deadline can cost you thousands in penalties.</p>
<p>Here are the critical dates every business owner must know:</p>
<ul>
<li><strong>GRA PAYE Deadline:</strong> 14th of each month (monthly employee taxes)</li>
<li><strong>GRA VAT Return:</strong> 20th of following month (VAT registration required)</li>
<li><strong>RGD Annual Filing:</strong> Within 30 days of AGM (company annual return)</li>
<li><strong>SSNIT Contribution:</strong> 14th of each month (employee pension contributions)</li>
</ul>
<p>Missing these deadlines results in:</p>
<ul>
<li>Penalty surcharges: 5% per month of unpaid tax (up to 50%)</li>
<li>GRA enforcement actions and business closure threats</li>
<li>Loss of business registration and legal standing</li>
</ul>
<p>Tomorrow we''ll map out your complete tax calendar for the year.</p>
<p>— The TiqBooks Team</p>', 0
FROM email_courses WHERE slug = 'tax-compliance-101';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 2, 'The Complete Tax Calendar for Your Business',
'<h2>Email 2 of 4: The Complete Tax Calendar for Your Business</h2>
<p>Hi,</p>
<p>A tax calendar is your insurance policy against penalties.</p>
<p><strong>Here''s what you need to track:</strong></p>
<p><strong>Monthly (14th):</strong> PAYE & SSNIT due | Monthly reconciliation</p>
<p><strong>Quarterly (20th of month following quarter):</strong> VAT returns | Quarterly compliance review</p>
<p><strong>Annual (January 31st):</strong> RGD annual returns | GRA annual tax filing</p>
<p><strong>Strategic Planning:</strong> Start year-end planning by September | Tax deduction review by November</p>
<p>The TiqBooks Tax Compliance Checklist (your download) maps all these dates. Print it and stick it above your desk.</p>
<p>Tomorrow: The 3 most common tax mistakes and how to avoid them.</p>
<p>— The TiqBooks Team</p>', 24
FROM email_courses WHERE slug = 'tax-compliance-101';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 3, 'The 3 Most Common Tax Mistakes Ghana Businesses Make',
'<h2>Email 3 of 4: The 3 Most Common Tax Mistakes Ghana Businesses Make</h2>
<p>Hi,</p>
<p>Here are the costly errors we see every year:</p>
<p><strong>Mistake #1: Poor Documentation</strong><br/>GRA requires 6 years of records. Not keeping invoices, receipts, and payment proof? You lose all deduction claims and face penalties.</p>
<p><strong>Mistake #2: Missing Quarterly Reconciliation</strong><br/>Waiting until year-end to reconcile leads to scrambling, missed deductions, and overpayment of taxes.</p>
<p><strong>Mistake #3: Ignoring VAT Threshold</strong><br/>Hit GHS 100,000 revenue? You''re required to register for VAT. Ignoring this triggers penalties and forced closure.</p>
<p>Tomorrow, your action plan: exactly how to avoid these mistakes starting today.</p>
<p>— The TiqBooks Team</p>', 48
FROM email_courses WHERE slug = 'tax-compliance-101';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 4, 'Your Tax Compliance Action Plan (Starting Today)',
'<h2>Email 4 of 4: Your Tax Compliance Action Plan</h2>
<p>Hi,</p>
<p>Here''s your step-by-step action plan:</p>
<p><strong>This Week:</strong> Post your tax calendar where you see it daily. Mark GRA deadlines in your phone calendar with reminders.</p>
<p><strong>This Month:</strong> Audit your documentation system. Create folders for invoices, receipts, and payments. Use the TiqBooks Bookkeeping Template (your download) as your guide.</p>
<p><strong>This Quarter:</strong> Set up monthly reconciliation reviews on the 10th of each month (before the 14th deadline).</p>
<p><strong>This Year:</strong> Calculate whether you''ve hit the VAT threshold. If yes, register immediately.</p>
<p>Want help executing this plan? TiqBooks specializes in making Ghana tax compliance stress-free. Let''s talk about quarterly reviews, automated PAYE tracking, or full bookkeeping support.</p>
<p>— The TiqBooks Team</p>', 72
FROM email_courses WHERE slug = 'tax-compliance-101';

-- Bookkeeping Basics Emails
INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 1, 'Why Proper Bookkeeping is Your Business''s Best Investment',
'<h2>Email 1 of 4: Stop Guessing Your Numbers</h2>
<p>Hi,</p>
<p>Many Ghanaian business owners make decisions based on gut feeling, not numbers.</p>
<p>The result: Missing profit opportunities, overspending on the wrong areas, and surprise tax bills.</p>
<p>Proper bookkeeping gives you:</p>
<ul>
<li><strong>Real-time profit visibility:</strong> Know exactly how much you''re making each month</li>
<li><strong>Smart decisions:</strong> See which products/services are most profitable</li>
<li><strong>Tax optimization:</strong> Catch deductions before year-end</li>
<li><strong>Investor confidence:</strong> If you need funding, clean books open doors</li>
<li><strong>Compliance assurance:</strong> GRA has zero arguments with your records</li>
</ul>
<p>Tomorrow: Setting up your chart of accounts—the foundation of everything.</p>
<p>— The TiqBooks Team</p>', 0
FROM email_courses WHERE slug = 'bookkeeping-basics';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 2, 'Your Chart of Accounts: The Blueprint of Your Books',
'<h2>Email 2 of 4: Chart of Accounts Setup</h2>
<p>Hi,</p>
<p>Your chart of accounts (CoA) is the organizational structure for your money.</p>
<p>Instead of guessing where money flows, you categorize it. This reveals:</p>
<p><strong>Asset Accounts:</strong> Bank accounts, cash, inventory, equipment, vehicles</p>
<p><strong>Liability Accounts:</strong> Bank loans, supplier invoices, tax payables</p>
<p><strong>Income Accounts:</strong> Service revenue, product sales, other income</p>
<p><strong>Expense Accounts:</strong> Staff salaries, rent, utilities, transportation, office supplies</p>
<p>The TiqBooks Bookkeeping Template includes a pre-built CoA. Start there, customize for your business.</p>
<p>Tomorrow: How to record transactions correctly.</p>
<p>— The TiqBooks Team</p>', 24
FROM email_courses WHERE slug = 'bookkeeping-basics';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 3, 'Recording Transactions: The Heart of Accurate Books',
'<h2>Email 3 of 4: Recording Transactions the Right Way</h2>
<p>Hi,</p>
<p>Recording a transaction is simple once you understand debits and credits.</p>
<p><strong>Every transaction has two sides:</strong></p>
<p>Example: You pay GHS 500 for office supplies using your bank account.</p>
<ul>
<li>Debit: Office Supplies Expense (where the money goes)</li>
<li>Credit: Bank Account (where the money comes from)</li>
</ul>
<p>This double-entry method catches errors automatically. If debits don''t equal credits, something''s wrong.</p>
<p><strong>Golden Rule:</strong> Record transactions immediately. Waiting leads to forgotten details and missed deductions.</p>
<p>Monthly reconciliation: Match your recorded transactions to bank statements.</p>
<p>Tomorrow: Building your complete bookkeeping system.</p>
<p>— The TiqBooks Team</p>', 48
FROM email_courses WHERE slug = 'bookkeeping-basics';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 4, 'Your Bookkeeping System (Starting Today)',
'<h2>Email 4 of 4: Your Bookkeeping System Setup</h2>
<p>Hi,</p>
<p>Here''s how to implement this starting today:</p>
<p><strong>This Week:</strong> Set up your chart of accounts using the TiqBooks template.</p>
<p><strong>This Week:</strong> Gather all invoices, receipts, and bank statements from this month. Start recording them.</p>
<p><strong>Each Day:</strong> Spend 15 minutes recording that day''s transactions. Never let them pile up.</p>
<p><strong>First Month-End:</strong> Reconcile your bank account to your records. Fix any discrepancies.</p>
<p><strong>Each Month:</strong> Repeat reconciliation on the 10th. Review profit/loss and cash flow.</p>
<p><strong>Tools:</strong> Spreadsheet (if starting simple) or QuickBooks/Sage (if you want automation).</p>
<p>This system takes 30 minutes per day but saves hours at year-end and catches profit leaks immediately.</p>
<p>Ready to have someone else handle bookkeeping? TiqBooks offers full bookkeeping services.</p>
<p>— The TiqBooks Team</p>', 72
FROM email_courses WHERE slug = 'bookkeeping-basics';

-- Payroll Mastery Emails
INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 1, 'PAYE & SSNIT Explained: What You Actually Owe',
'<h2>Email 1 of 4: PAYE & SSNIT Explained</h2>
<p>Hi,</p>
<p>Confused about PAYE and SSNIT? Here''s the simple breakdown:</p>
<p><strong>PAYE (Pay As You Earn):</strong> Tax withheld from employee salaries and paid to GRA by the 14th of each month.</p>
<p><strong>Formula:</strong> Employee salary × tax rate (varies based on income bracket)</p>
<p><strong>SSNIT:</strong> Employee pension contribution withheld and paid to SSNIT by the 14th of each month.</p>
<p><strong>Formula:</strong> 5.5% of employee salary (employer also contributes 13.5% separately)</p>
<p><strong>Critical Dates:</strong> Both due on the 14th of the following month. Late payments = 5% monthly penalties.</p>
<p><strong>GRA Bracket Rates (2026):</strong></p>
<ul>
<li>GHS 0–600: 0%</li>
<li>GHS 601–1,800: 5%</li>
<li>GHS 1,801+: 10%</li>
</ul>
<p>Tomorrow: Building your actual payroll and calculating correctly.</p>
<p>— The TiqBooks Team</p>', 0
FROM email_courses WHERE slug = 'payroll-mastery';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 2, 'Building Your Payroll: Salaries, Deductions, and Net Pay',
'<h2>Email 2 of 4: Building Your Payroll Structure</h2>
<p>Hi,</p>
<p>Here''s how to structure salary for each employee:</p>
<p><strong>Example: Employee earning GHS 3,000/month</strong></p>
<ul>
<li>Gross Salary: GHS 3,000</li>
<li>PAYE Tax (10% bracket): GHS 300</li>
<li>SSNIT Employee Contribution (5.5%): GHS 165</li>
<li>Net Pay to Employee: GHS 2,535</li>
</ul>
<p><strong>Your Business Owes (on top):</strong></p>
<ul>
<li>SSNIT Employer Contribution (13.5%): GHS 405</li>
<li>Total Cost to Business: GHS 3,405</li>
</ul>
<p>Many employers forget the employer SSNIT portion. That''s a major budget hit when you don''t budget for it.</p>
<p>The TiqBooks Payroll Calculator automates all of this. Download it with your payroll guide.</p>
<p>Tomorrow: Documentation and compliance requirements.</p>
<p>— The TiqBooks Team</p>', 24
FROM email_courses WHERE slug = 'payroll-mastery';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 3, 'Payroll Compliance: Documentation You Must Keep',
'<h2>Email 3 of 4: Staying Compliant with Payroll</h2>
<p>Hi,</p>
<p>GRA requires you to keep complete payroll records for 6 years.</p>
<p><strong>Documentation You Must Maintain:</strong></p>
<ul>
<li>Payroll register (every employee, every month)</li>
<li>Individual employee salary records and deductions</li>
<li>PAYE payment receipts (GRA acknowledgments)</li>
<li>SSNIT payment receipts and contribution records</li>
<li>Employment contracts for all staff</li>
</ul>
<p><strong>Critical Compliance Deadlines:</strong></p>
<ul>
<li>PAYE & SSNIT due: 14th of each month</li>
<li>Annual PAYE reconciliation: January 31st</li>
<li>SSNIT annual reconciliation: As required</li>
</ul>
<p>Missing payroll deadlines triggers penalties for your business and potential salary deductions for employees.</p>
<p>Tomorrow: How to automate payroll so nothing falls through the cracks.</p>
<p>— The TiqBooks Team</p>', 48
FROM email_courses WHERE slug = 'payroll-mastery';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 4, 'Automate Your Payroll (Starting Today)',
'<h2>Email 4 of 4: Your Payroll Automation Plan</h2>
<p>Hi,</p>
<p>Here''s how to set up payroll automation:</p>
<p><strong>Month 1:</strong> Set up employee records with salaries, tax brackets, and deduction preferences. Calculate net pay for each using the TiqBooks Payroll Calculator.</p>
<p><strong>Month 1:</strong> Create a monthly payroll checklist: Calculate pay, create payslips, pay employees, remit PAYE/SSNIT to GRA, reconcile.</p>
<p><strong>Each Month (on 5th):</strong> Run payroll calculations. Create payslips for employees.</p>
<p><strong>Each Month (on 8th):</strong> Pay employees their net salaries.</p>
<p><strong>Each Month (by 14th):</strong> Remit PAYE and SSNIT to GRA. Keep receipts.</p>
<p><strong>Tools:</strong> Spreadsheet (if simple) or payroll software like Sage HCM or QuickBooks.</p>
<p>Automating payroll saves 2 hours monthly and eliminates calculation errors that cost you money and employee goodwill.</p>
<p>Need help? TiqBooks handles full payroll processing and compliance.</p>
<p>— The TiqBooks Team</p>', 72
FROM email_courses WHERE slug = 'payroll-mastery';

-- VAT Registration & Management Emails
INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 1, 'Should You Register for VAT? Thresholds and Timing',
'<h2>Email 1 of 3: Should You Register for VAT?</h2>
<p>Hi,</p>
<p>VAT registration is mandatory at a specific revenue threshold. Here''s when:</p>
<p><strong>Mandatory Registration Threshold (2026):</strong> GHS 100,000 annual revenue</p>
<p>If you''ve hit GHS 100,000 in any 12-month period, you MUST register for VAT.</p>
<p><strong>Benefits of VAT Registration:</strong></p>
<ul>
<li>Reclaim VAT on business expenses (12.5% back on purchases)</li>
<li>Charge VAT to customers (they pay it, you remit to GRA)</li>
<li>Cleaner business image with larger clients</li>
<li>Access to B2B clients who require VAT registration</li>
</ul>
<p><strong>Downsides:</strong> Compliance headaches, quarterly returns, detailed record-keeping.</p>
<p><strong>The Decision:</strong> If you''re close to GHS 100,000, the VAT refund benefits usually outweigh the compliance cost.</p>
<p>Tomorrow: How VAT registration and return filing actually works.</p>
<p>— The TiqBooks Team</p>', 0
FROM email_courses WHERE slug = 'vat-registration-management';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 2, 'VAT Calculation & Filing: Input Tax vs Output Tax',
'<h2>Email 2 of 3: VAT Calculation & Filing Explained</h2>
<p>Hi,</p>
<p>VAT filing is simpler than it sounds once you understand inputs and outputs.</p>
<p><strong>Output Tax:</strong> VAT you charge customers (12.5% on your invoices)</p>
<p><strong>Input Tax:</strong> VAT you paid on business expenses (12.5% on supplier invoices)</p>
<p><strong>VAT Due to GRA:</strong> Output Tax minus Input Tax</p>
<p><strong>Example:</strong></p>
<ul>
<li>You invoice customers GHS 1,000: Output tax = GHS 125</li>
<li>You buy supplies for GHS 400: Input tax = GHS 50</li>
<li>VAT due to GRA: GHS 125 - GHS 50 = GHS 75</li>
</ul>
<p><strong>Filing Schedule:</strong> Quarterly returns due within 20 days of quarter-end (Jan 31, Apr 30, Jul 31, Oct 31).</p>
<p>The TiqBooks VAT Workbook walks you through calculations and filing step-by-step.</p>
<p>Tomorrow: Smart VAT planning to minimize payments.</p>
<p>— The TiqBooks Team</p>', 24
FROM email_courses WHERE slug = 'vat-registration-management';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 3, 'VAT Planning: Minimizing Liability Legally',
'<h2>Email 3 of 3: VAT Planning Strategies</h2>
<p>Hi,</p>
<p>Here are legal VAT minimization tactics:</p>
<p><strong>1. Document Everything:</strong> Every GHS 50 receipt is an input tax credit. Loose documentation = lost money.</p>
<p><strong>2. Timing:</strong> If you expect a big expense quarter, make purchases before/during that quarter to offset VAT.</p>
<p><strong>3. Business Structure:</strong> Sometimes registering for VAT earlier (before threshold) is smart if your input costs are high.</p>
<p><strong>4. Mixed Supplies:</strong> Some products/services are VAT-exempt. Understand which to optimize.</p>
<p>VAT planning integrated with overall tax planning saves GHS 500–1,000+ per year for most businesses.</p>
<p>Questions? TiqBooks VAT expertise helps you optimize quarterly and annual filings.</p>
<p>— The TiqBooks Team</p>', 48
FROM email_courses WHERE slug = 'vat-registration-management';

-- Year-End Tax Planning Emails
INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 1, 'Tax Planning is Not Tax Evasion: The Legal Difference',
'<h2>Email 1 of 4: Tax Planning vs Tax Evasion</h2>
<p>Hi,</p>
<p>Many business owners fear talking about tax planning because they confuse it with evasion.</p>
<p><strong>Tax Evasion:</strong> Illegal. Hiding income, lying on returns, destroying records. Prison-worthy.</p>
<p><strong>Tax Planning:</strong> Legal. Using legitimate deductions and timing strategies to minimize taxes. Governments expect this.</p>
<p>Smart tax planning:</p>
<ul>
<li>Maximizes deductions you''re entitled to</li>
<li>Times business expenses strategically</li>
<li>Uses legal entity structures</li>
<li>Leverages credits and allowances</li>
</ul>
<p>Starting September (Q4), most businesses review year-to-date numbers and optimize. This course teaches you exactly that.</p>
<p>Tomorrow: Deduction opportunities most businesses miss.</p>
<p>— The TiqBooks Team</p>', 0
FROM email_courses WHERE slug = 'year-end-tax-planning';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 2, 'Hidden Deduction Opportunities You''re Probably Missing',
'<h2>Email 2 of 4: Deduction Opportunities</h2>
<p>Hi,</p>
<p>Here are common deductions Ghana business owners forget:</p>
<p><strong>Office Expenses:</strong> Rent, utilities, internet, phone—all deductible if business-related.</p>
<p><strong>Transportation:</strong> Vehicle fuel, maintenance, repairs for business use. Keep mileage logs.</p>
<p><strong>Professional Services:</strong> Accountant fees, lawyer fees, consultant fees—all deductible.</p>
<p><strong>Training & Development:</strong> Courses, books, certifications for you and staff.</p>
<p><strong>Home Office:</strong> If you work from home, a percentage of utilities, rent, insurance.</p>
<p><strong>Equipment:</strong> Computers, furniture, tools. Depreciated over useful life.</p>
<p><strong>Supplies:</strong> Inventory, office supplies, packaging—all deductible cost of goods sold.</p>
<p>The TiqBooks Year-End Planning Guide has a complete deduction checklist. Go through it line-by-line.</p>
<p>Tomorrow: Tax scenarios and what-if planning.</p>
<p>— The TiqBooks Team</p>', 24
FROM email_courses WHERE slug = 'year-end-tax-planning';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 3, 'Tax Scenarios: Model Your Options and Optimize',
'<h2>Email 3 of 4: Tax Scenarios & Modeling</h2>
<p>Hi,</p>
<p>By Q4, you know roughly your year-end profit. Now model what-if scenarios:</p>
<p><strong>Scenario A:</strong> Do nothing. Pay full tax on your projected profit.</p>
<p><strong>Scenario B:</strong> Make strategic purchases (equipment, training). Reduces taxable income.</p>
<p><strong>Scenario C:</strong> Defer revenue to next year (if possible). Lower this year''s tax.</p>
<p><strong>Scenario D:</strong> Accelerate deductions into Q4. Reduces this year''s tax.</p>
<p><strong>Example:</strong> If you''re looking at GHS 50,000 profit and can make GHS 5,000 in qualified equipment purchases, you reduce taxable income to GHS 45,000 = GHS 4,500 in potential tax savings.</p>
<p>The key: Timing and documentation. Every deduction must be real and documented.</p>
<p>Tomorrow: Your action plan for Q4 and year-end.</p>
<p>— The TiqBooks Team</p>', 48
FROM email_courses WHERE slug = 'year-end-tax-planning';

INSERT INTO course_emails (course_id, sequence, subject, content, delay_hours)
SELECT id, 4, 'Your Year-End Tax Checklist (Starting September)',
'<h2>Email 4 of 4: Your Year-End Action Plan</h2>
<p>Hi,</p>
<p>Here''s your step-by-step action plan:</p>
<p><strong>September:</strong> Run year-to-date financials. Calculate estimated profit for Dec 31.</p>
<p><strong>September:</strong> Review all deductions using the TiqBooks checklist. Are you capturing everything?</p>
<p><strong>October:</strong> Model tax scenarios. What strategic purchases would help? Are there timing opportunities?</p>
<p><strong>October–November:</strong> Execute optimizations. Make equipment purchases, defer revenue if possible, accelerate deductions.</p>
<p><strong>November:</strong> Reconcile all accounts. Ensure clean books for tax filing.</p>
<p><strong>December:</strong> Final review. Ensure all year-end documentation is complete.</p>
<p><strong>January 31:</strong> File your annual tax return with GRA (with clean, backed-up records).</p>
<p>This discipline now prevents scrambling, penalties, and overpayment later.</p>
<p>Ready to have a professional guide this process? TiqBooks specializes in year-end planning and optimization.</p>
<p>— The TiqBooks Team</p>', 72
FROM email_courses WHERE slug = 'year-end-tax-planning';

-- Create Indexes for Performance
CREATE INDEX idx_course_enrollments_lead_id ON course_enrollments(lead_id);
CREATE INDEX idx_course_enrollments_course_id ON course_enrollments(course_id);
CREATE INDEX idx_course_enrollments_enrolled_at ON course_enrollments(enrolled_at);
CREATE INDEX idx_course_emails_course_id ON course_emails(course_id);
CREATE INDEX idx_course_email_logs_enrollment_id ON course_email_logs(enrollment_id);

-- Enable Row Level Security
ALTER TABLE email_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_email_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Public Read Access for Courses (for display on page)
CREATE POLICY "Allow public read on email_courses"
ON email_courses FOR SELECT USING (true);

CREATE POLICY "Allow public read on course_emails"
ON course_emails FOR SELECT USING (true);

-- RLS Policies: Users can only see their own enrollments
CREATE POLICY "Users can see their own enrollments"
ON course_enrollments FOR SELECT
USING (lead_id = (SELECT id FROM leads WHERE email = current_user_email() LIMIT 1));

CREATE POLICY "Users can insert their own enrollments"
ON course_enrollments FOR INSERT
WITH CHECK (lead_id = (SELECT id FROM leads WHERE email = current_user_email() LIMIT 1));

CREATE POLICY "Allow public read on course_email_logs"
ON course_email_logs FOR SELECT USING (true);
