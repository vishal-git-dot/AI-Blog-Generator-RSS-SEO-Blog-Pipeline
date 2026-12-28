---
title: "قبل استيراد CSV إلى QGIS: افحص إحداثيات GPS باستخدام Python"
slug: "csv-qgis-gps-python"
author: "Salah Al-Habbab"
source: "devto_python"
published: "Mon, 28 Dec 2026 05:25:28 +0000"
description: "عندما نستورد نقاط GPS من ملف CSV قد تظهر النقاط في مكان بعيد عن منطقة الدراسة، رغم أن كل قيمة تبدو رقمًا صحيحًا. تبديل خط العرض والطول لا يولّد دائمًا خطأً: ..."
keywords: "csv, return, row, qgis, longitude, latitude, issue, utf"
generated: "2026-12-28T05:40:28.125041"
---

# قبل استيراد CSV إلى QGIS: افحص إحداثيات GPS باستخدام Python

## Overview

عندما نستورد نقاط GPS من ملف CSV قد تظهر النقاط في مكان بعيد عن منطقة الدراسة، رغم أن كل قيمة تبدو رقمًا صحيحًا. تبديل خط العرض والطول لا يولّد دائمًا خطأً: إذا كان الرقمان ضمن الحدود العالمية فقد يقبل QGIS النقطة ويرسمها في موقع آخر. لذلك من الأفضل فحص البيانات قبل رسمها، لا بعد بناء التحليل المكاني عليها. 1. ملف تجريبي صغير احفظ المثال التالي باسم points.csv بترميز UTF-8. القيم اصطناعية للتدريب، ومنطقة الدراسة المفترضة مستطيل صغير حول باريس؛ لا تمثل مسحًا ميدانيًا حقيقيًا. id,longitude,latitude A,2.350,48.850 B,48.860,2.360 C,181,48.870 D,,48.830 E,2.370,48.850 F,3.000,48.900 لاحظ أن A وE سليمتان داخل المنطقة المفترضة. أما B فالرقمان مقبولان عالميًا، لكن تبديلهما يضع النقطة داخل المنطقة. C يتجاوز مجال خط الطول، وD ناقص، وF خارج منطقة الدراسة لكنه ليس رقمًا غير صالح. 2. فحص آلي بلا مكتبات خارجية احفظ الملف التالي باسم validate.py بجوار CSV. البرنامج لا يعدّل الملف الأصلي ولا يبدّل الإحداثيات تلقائيًا؛ يفصل المقبول عن السجلات التي تحتاج مراجعة. import csv import math # حدود تقريبية لمنطقة المثال؛ استبدلها بحدود دراستك # الصيغة: lon_min, lon_max, lat_min, lat_max BBOX = ( 2.2 , 2.5 , 48.7 , 49.0 ) def inside ( x , y ) : xmin , xmax , ymin , ymax = BBOX return xmin <= x <= xmax and ymin <= y <= ymax def reason ( row ) : try : x = float ( row [ 'longitude' ] ) y = float ( row [ 'latitude' ] ) except ( ValueError , TypeError ) : return 'invalid_number' if not ( math . isfinite ( x ) and math . isfinite ( y ) ) : return 'invalid_number' if not ( - 180 <= x <= 180 and - 90 <= y <= 90 ) : return 'invalid_range' if inside ( x , y ) : return '' if inside ( y , x ) : return 'possible_swap' return 'outside_study_area' with open ( 'points.csv' , encoding = 'utf-8-sig' , newline = '' ) as src , \ open ( 'points_clean.csv' , 'w' , encoding = 'utf-8' , newline = '' ) as good , \ open ( 'points_review.csv' , 'w' , encoding = 'utf-8' , newline = '' ) as bad : reader = csv . DictReader ( src ) fields = reader . fieldnames or [ ] if not { 'longitude' , 'latitude' } . issubset ( fields ) : raise ValueError ( 'Missing longitude/latitude columns' ) clean = csv . DictWriter ( good , fieldnames = fields ) review = csv . DictWriter ( bad , fieldnames = fields + [ 'issue' ] ) clean . writeheader ( ) review . writeheader ( ) for row in reader : issue = reason ( row ) if issue : review . writerow ( dict ( row , issue = issue ) ) else : clean . writerow ( row ) شغّل python validate.py . النتيجة المتوقعة أن يحتوي points_clean.csv على A وE، ويحتوي points_review.csv على أربع نقاط مع سبب المراجعة. تأكد من أصل كل سجل قبل إصلاحه: ظهور B داخل المنطقة بعد التبديل مجرد مؤشر وليس إثباتًا أن ترتيب الأعمدة خاطئ، وخارج المستطيل لا يعني أن الموقع خاطئ بالضرورة. 3. استيراد الملف النظيف إلى QGIS افتح Data Source Manager ثم Delimited Text، واختر points_clean.csv . حدد الفاصل Comma، واختر Point coordinates، ثم X field = longitude وY field = latitude. في هذا المثال الإحداثيات بالدرجات العشرية وفق WGS 84، لذلك اختر CRS ‏EPSG:4326. بعد الإضافة يفترض أن تظهر نقطتان قريبًا من منطقة المثال. افحص عدد الصفوف في جدول السمات واستخدم Zoom to Layer، وقارن المواقع بخريطة أو حدود دراسة موثوقة. احفظ الطبقة في GeoPackage عندما تحتاج طبقة مستقلة عن ملف CSV. إذا كانت بياناتك مسقطة بالمتر مثل UTM فلا تطبق الحدود العالمية للدرجات ولا تختَر EPSG:4326 لمجرد أنه شائع؛ راجع تعريف النظام الذي صدر به الملف. وإذا كان الفاصل فاصلة منقوطة أو الكسور مكتوبة بفاصلة عشرية، فاضبط صيغة القراءة قبل تشغيل هذا المثال. الخلاصة التحقق من الأرقام والحدود والمنطقة الجغرافية قبل الاستيراد يقلل التخمين. والأسلم إبقاء السجلات المشتبه بها في ملف منفصل بدل تصحيحها آليًا دون معرفة مصدرها. مرجع رسمي: QGIS: Opening Data . للخطوات البصرية داخل QGIS: دليل استيراد إحداثيات GPS من ملف CSV على بصمتك، وهو موقعي. أُعد هذا الشرح بالاستعانة بالذكاء الاصطناعي، وتم التحقق من منطق المثال البرمجي على البيانات الاصطناعية، ولم يُجرَ مسح ميداني أو اختبار داخل QGIS.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/salah_alhabbab/qbl-styrd-csv-l-qgis-fhs-hdthyt-gps-bstkhdm-python-2c9m

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
