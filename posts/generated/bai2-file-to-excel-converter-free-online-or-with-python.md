---
title: "BAI2 file to Excel converter: free online or with Python"
slug: "bai2-file-to-excel-converter-free-online-or-with-python"
author: "Martin Petrov"
source: "devto_python"
published: "Mon, 28 Dec 2026 05:25:12 +0000"
description: "BAI2 is the Bank Administration Institute text format that US corporate banks use for balance and transaction reporting, usually delivered as .bai , .bai2 or..."
keywords: "file, balance, check, account, fee, excel, transaction, code"
generated: "2026-12-28T05:40:28.125390"
---

# BAI2 file to Excel converter: free online or with Python

## Overview

BAI2 is the Bank Administration Institute text format that US corporate banks use for balance and transaction reporting, usually delivered as .bai , .bai2 or .txt . To convert a BAI2 file to Excel you can use the free converter in the browser with no sign-up ( BAI2 to Excel online ), or parse it offline with the open-source package pip install bai2-to-excel , which writes CSV that Excel opens directly. Both give you one row per transaction with a signed amount and running balance, and check the account balances. What is inside a BAI2 file BAI2 is comma-separated, with one record per line and a record code in the first field. The package handles these (from its README and source): Record Content 01 File header (sender, receiver, file date) 02 Group header (group date, currency) 03 Account identifier with balance fields: type code 010 = opening, 015 = closing 16 One transaction: type code, amount, references, text 88 Continuation of the previous line 49 Account trailer 98 / 99 Group and file trailers Amounts have no decimal point: 450000 with two decimals is 4500.00 . The package knows zero-decimal and three-decimal currencies (JPY, KRW and BHD, KWD, OMR) and uses two decimals otherwise. It also maps 28 common transaction type codes to names, for example 165 Preauthorized ACH Credit, 475 Check Paid, 195 and 495 wires, 115 Lockbox Deposit and 698 Miscellaneous Bank Fee. Convert it in Python The package uses only the standard library. This is the demo file used below ( statement.bai2 ): 01 , CHASUS33 , ACMECORP , 261115 , 0800 , 1 , , , 2 / 02 , ACMECORP , CHASUS33 , 1 , 261114 , 2359 , USD , 2 / 03 , 000123456789 , USD , 010 , 2500000 , , , 015 , 2795000 , , , / 16 , 165 , 450000 , 0 , BNKREF001 , INV - 2026 - 88 , ACH CREDIT NORTHWIND TRADING LLC / 88 , PAYMENT FOR INVOICE 2026 - 88 / 16 , 475 , 125000 , 0 , BNKREF002 , CHK - 4012 , CHECK PAID OFFICE LEASE / 16 , 698 , 30000 , 0 , BNKREF003 , FEE - NOV , MONTHLY TREASURY ACCOUNT FEE / 49 , 5900000 , 5 / 98 , 5900000 , 1 , 7 / 99 , 5900000 , 1 , 9 / The script: import bai2_to_excel as b2 accounts = b2 . parse_file ( "statement.bai2" ) for acct in accounts : print ( acct [ "account" ] , acct [ "currency" ] , "opening" , acct [ "opening_balance" ] , "closing" , acct [ "closing_balance" ] , "balance_ok:" , acct [ "balance_ok" ] ) for tx in acct [ "transactions" ] : print ( tx [ "date" ] , tx [ "type_code" ] , tx [ "amount" ] , tx [ "description" ] , tx [ "balance" ] ) print ( b2 . to_csv ( accounts ) ) Real output: 000123456789 USD opening 25000.0 closing 27950.0 balance_ok : True 2026 - 11 - 14 165 4500.0 Preauthorized ACH Credit : ACH CREDIT NORTHWIND TRADING LLC PAYMENT FOR INVOICE 2026 - 88 29500.0 2026 - 11 - 14 475 - 1250.0 Check Paid : CHECK PAID OFFICE LEASE 28250.0 2026 - 11 - 14 698 - 300.0 Miscellaneous Bank Fee : MONTHLY TREASURY ACCOUNT FEE 27950.0 Date , Account , Currency , Type Code , Description , Reference , Amount , Balance 2026 - 11 - 14 , 000123456789 , USD , 165 , Preauthorized ACH Credit : ACH CREDIT NORTHWIND TRADING LLC PAYMENT FOR INVOICE 2026 - 88 , INV - 2026 - 88 , 4500.00 , 29500.00 2026 - 11 - 14 , 000123456789 , USD , 475 , Check Paid : CHECK PAID OFFICE LEASE , CHK - 4012 , - 1250.00 , 28250.00 2026 - 11 - 14 , 000123456789 , USD , 698 , Miscellaneous Bank Fee : MONTHLY TREASURY ACCOUNT FEE , FEE - NOV , - 300.00 , 27950.00 You can also call to_xero_csv , to_qbo_csv (QuickBooks / Sage three-column CSV) and to_json . One line on the command line bai2-to-excel statement.bai2 -o statement.csv This finished with exit code 0 and wrote the CSV shown above. --format xero , --format qbo and --format json select the other outputs. Common problems Amounts have no decimal point. 450000 means 4500.00 in a two-decimal currency. Reading the raw file in Excel shows the number 450000, which is wrong by a factor of 100. Debit or credit is decided by the type code. In 16 records the amount is unsigned. The package signs it from the transaction type code: known codes use their table entry, and unknown codes are treated as debits when they fall in 400 to 699 and as credits otherwise. In the sample, the check ( 475 ) and the fee ( 698 ) become negative. Long text is split with 88 lines. The parser joins continuation lines into the transaction before it, which is why the first transaction description above contains the words from the 88 line. Balance check. balance_ok compares the 010 opening balance plus the transactions with the 015 closing balance for each account. It is None if one of the two is missing from the 03 record. Encoding. UTF-8 (with BOM), cp1252 and latin-1 are tried in that order. Limits The parser reads the balance fields of the 03 record and the 16 transactions. It does not create a separate entry for the 49 , 98 and 99 totals, and it uses the group date (record 02 ) or the file date as the date of every transaction, since BAI2 transactions carry no date of their own. If no 16 record with an amount is found, parse raises BAI2Error . I tested it here with the one small demo file shown; real files from your bank may use fields the package does not read. Package: bai2-to-excel on PyPI (standard library only, no network calls). Disclosure: I build the tool used in this post, and the article was written with AI assistance. If a code sample does not work for you, tell me in the comments and I will fix it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/martinpython/bai2-file-to-excel-converter-free-online-or-with-python-1ik4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
