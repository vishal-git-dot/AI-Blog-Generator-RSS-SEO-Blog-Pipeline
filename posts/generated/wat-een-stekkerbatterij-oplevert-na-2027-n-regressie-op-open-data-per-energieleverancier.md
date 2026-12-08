---
title: "Wat een stekkerbatterij oplevert na 2027: één regressie op open data per energieleverancier"
slug: "wat-een-stekkerbatterij-oplevert-na-2027-n-regressie-op-open-data-per-energieleverancier"
author: "Stekkergids"
source: "devto_python"
published: "Tue, 08 Dec 2026 17:49:29 +0000"
description: "Op 1 januari 2027 stopt in Nederland de salderingsregeling. Wat je zonnepanelen terugleveren, wordt dan niet meer weggestreept tegen wat je afneemt. Je krijg..."
keywords: "per, een, jaar, dat, kwh, leverancier, het, terugleververgoeding"
generated: "2026-12-08T17:57:13.709460"
---

# Wat een stekkerbatterij oplevert na 2027: één regressie op open data per energieleverancier

## Overview

Op 1 januari 2027 stopt in Nederland de salderingsregeling. Wat je zonnepanelen terugleveren, wordt dan niet meer weggestreept tegen wat je afneemt. Je krijgt er alleen nog de terugleververgoeding van je energieleverancier voor, en bij sommige leveranciers gaan daar terugleverkosten nog vanaf. Dat maakt één variabele ineens dominant in de rekensom van een thuisbatterij: de netto terugleververgoeding per kWh . Hoe lager die is, hoe meer het oplevert om je overschot op te slaan in plaats van het terug te leveren. We hebben de cijfers per leverancier als open dataset gepubliceerd (CSV en JSON, CC BY 4.0): github.com/stekkergids/terugleververgoeding-data . In dit artikel laten we zien wat je er in een paar regels code uit haalt. De data Twaalf Nederlandse leveranciers, stand 4 december 2026. Per leverancier staan erin: de netto terugleververgoeding in 2027 (ct/kWh, incl. btw, vast contract); de jaarlijkse besparing en de terugverdientijd voor twee veelverkochte stekkerbatterijen, de Marstek Venus E 3.0 en de Zendure SolarFlow 2400 AC+. Het voorbeeldhuishouden heeft 10 zonnepanelen, neemt 2.300 kWh per jaar af en betaalt € 0,29 per kWh. Leverancier Netto vergoeding (ct/kWh) Marstek E 3.0 (€/jaar) Zendure 2400 AC+ (€/jaar) Eneco 4,34 244 131 Vattenfall 3,99 248 133 Oxxio 3,81 251 135 DELTA Energie 2,00 274 147 Coolblue Energie 0,50 293 158 Vandebron 0,25 297 160 (Een selectie. De volledige tabel met 12 leveranciers staat in de repository.) Eén regressie, één getal import csv , io , statistics , urllib . request URL = ( "https://raw.githubusercontent.com/stekkergids/" "terugleververgoeding-data/main/nl_terugleververgoeding_per_leverancier.csv" ) rows = list ( csv . DictReader ( io . StringIO ( urllib . request . urlopen ( URL ) . read ( ) . decode ( ) ) ) ) x = [ float ( r [ "netto_terugleververgoeding_2027_ct_per_kwh" ] ) for r in rows ] for model in [ "marstek_venus_e_3_0" , "zendure_solarflow_2400_ac_plus" ] : y = [ float ( r [ f "{model}_besparing_eur_per_jaar" ] ) for r in rows ] slope , intercept = statistics . linear_regression ( x , y ) print ( f "{model}: {slope:.2f} euro per jaar per cent vergoeding" ) Uitkomst: marstek_venus_e_3_0: -12.95 euro per jaar per cent vergoeding zendure_solarflow_2400_ac_plus: -7.05 euro per jaar per cent vergoeding Wat dat getal betekent Elke cent terugleververgoeding kost een Marstek-eigenaar zo'n € 13 per jaar aan besparing. Tussen de duurste en de goedkoopste leverancier zit ruim 4 cent. Dat is € 53 per jaar verschil met precies hetzelfde apparaat op precies hetzelfde dak. De helling is ook direct te lezen als volume. Een helling van € 12,95 per cent per kWh betekent dat de batterij in dit huishouden ongeveer 1.300 kWh per jaar verschuift: stroom die anders tegen de vergoeding het net op was gegaan. Bij de kleinere Zendure-opstelling is dat ongeveer 700 kWh. De verhouding tussen die twee zegt meer over de opslagcapaciteit en de laadstrategie dan welke brochure ook. Twee kanttekeningen, eerlijk erbij: Het verband is bijna perfect lineair, en dat komt door het model. De besparing per leverancier komt uit ons rekenmodel en is niet per huishouden gemeten. Voor jouw eigen situatie verschuift vooral het volume (meer panelen of een lager verbruik geeft meer overschot). Het principe, dat een lagere vergoeding een hogere opbrengst geeft, blijft hetzelfde. Een hogere besparing betekent niet dat je goedkoper uit bent. Bij een lage vergoeding bespaart de batterij meer, maar alleen omdat je teruggeleverde stroom daar minder waard is. Kies een leverancier dus nooit op de batterijbesparing alleen. Vergelijk de totale jaarkosten: vaste leveringskosten, kWh-prijs, terugleververgoeding en eventuele terugleverkosten. Terugverdientijd De terugverdientijd in de dataset is gewoon aanschafprijs / jaarlijkse besparing . Voor de Marstek loopt die van 3,9 jaar (Vandebron, Pure Energie, Zonopnaam) tot 4,8 jaar (Eneco). Bij de Zendure is dat 5,7 tot 7,1 jaar. Wil je het voor je eigen situatie narekenen, met jouw panelen, verbruik en leverancier? Dat doet de rekentool op stekkergids.nl . De bronnen per leverancier staan in de tabel per energieleverancier , die we bijwerken zodra een leverancier zijn tarief aanpast. Gebruik de data De dataset staat onder CC BY 4.0. Je mag hem dus vrij gebruiken in je eigen dashboard, Home Assistant-sensor of scriptie, mits je de bron vermeldt. Een fout gezien of een leverancier die ontbreekt? Open een issue . Voor België staat in dezelfde repository de gemiddelde Vlaamse injectievergoeding over 2025, gemiddeld 3,16 ct/kWh volgens de Vlaamse Nutsregulator. Toelichting: stekkergids.be .

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/stekkergids/wat-een-stekkerbatterij-oplevert-na-2027-een-regressie-op-open-data-per-energieleverancier-39ll

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
