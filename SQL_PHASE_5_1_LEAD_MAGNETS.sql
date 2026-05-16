-- Phase 5.1: Lead Magnets System
-- Run these queries in Supabase SQL Editor

-- 1. Create lead_magnets table
CREATE TABLE IF NOT EXISTS lead_magnets (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL, -- 'tax', 'bookkeeping', 'payroll', 'vat', 'year-end'
  file_type TEXT NOT NULL, -- 'pdf', 'excel'
  file_url TEXT, -- S3 or public URL to the file
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create lead_magnet_downloads table (for tracking)
CREATE TABLE IF NOT EXISTS lead_magnet_downloads (
  id BIGSERIAL PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  lead_magnet_id BIGSERIAL NOT NULL REFERENCES lead_magnets(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(lead_id, lead_magnet_id) -- Prevent duplicate tracking
);

-- 3. Add columns to leads table for lead magnet tracking
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS lead_magnet_interests TEXT[] DEFAULT NULL,
ADD COLUMN IF NOT EXISTS lead_magnet_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS last_magnet_download TIMESTAMPTZ DEFAULT NULL;

-- 4. Insert the 5 lead magnet resources
INSERT INTO lead_magnets (title, description, slug, category, file_type) VALUES
('Ghana Tax Compliance Checklist - PDF', 'Complete checklist of all GRA compliance requirements, deadlines, and filing requirements for 2026', 'ghana-tax-compliance-checklist-pdf', 'tax', 'pdf'),
('Ghana Tax Compliance Checklist - Excel', 'Interactive Excel checklist with deadline tracker and status monitoring for tax requirements', 'ghana-tax-compliance-checklist-excel', 'tax', 'excel'),
('Bookkeeping Setup Template - PDF', 'Step-by-step guide to setting up your accounting system from scratch using QuickBooks or Sage', 'bookkeeping-setup-guide-pdf', 'bookkeeping', 'pdf'),
('Bookkeeping Setup Template - Excel', 'Ready-to-use Excel templates for chart of accounts, journal entries, and ledger setup', 'bookkeeping-setup-template-excel', 'bookkeeping', 'excel'),
('Payroll Calculation Guide - PDF', 'Complete guide to calculating PAYE, SSNIT contributions, and other deductions in Ghana', 'payroll-guide-pdf', 'payroll', 'pdf'),
('Payroll Calculation Guide - Excel', 'Automated Excel payroll calculator with formulas for salaries, taxes, and contributions', 'payroll-calculator-excel', 'payroll', 'excel'),
('VAT Registration Workbook - PDF', 'Everything you need to know about VAT registration, calculation, and filing in Ghana', 'vat-registration-workbook-pdf', 'vat', 'pdf'),
('VAT Registration Workbook - Excel', 'Interactive Excel workbook for tracking VAT inputs, outputs, and monthly filing', 'vat-workbook-excel', 'vat', 'excel'),
('Year-End Tax Planning Worksheet - PDF', 'Strategic tax planning checklist for Q4 with deduction opportunities and savings strategies', 'year-end-tax-planning-pdf', 'year-end', 'pdf'),
('Year-End Tax Planning Worksheet - Excel', 'Excel spreadsheet for modeling tax scenarios and identifying optimal deductions', 'year-end-planning-excel', 'year-end', 'excel');

-- 5. Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_lead_magnets_slug ON lead_magnets(slug);
CREATE INDEX IF NOT EXISTS idx_lead_magnets_category ON lead_magnets(category);
CREATE INDEX IF NOT EXISTS idx_lead_magnet_downloads_lead_id ON lead_magnet_downloads(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_magnet_downloads_magnet_id ON lead_magnet_downloads(lead_magnet_id);

-- 6. RLS Policy for lead_magnets (readable by all)
ALTER TABLE lead_magnets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lead_magnets_readable" ON lead_magnets
  FOR SELECT USING (true);

-- 7. RLS Policy for lead_magnet_downloads (only own downloads)
ALTER TABLE lead_magnet_downloads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_downloads" ON lead_magnet_downloads
  FOR SELECT USING (true);
