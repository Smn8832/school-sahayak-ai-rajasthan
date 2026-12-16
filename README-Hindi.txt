SCHOOL SAHAYAK AI RAJASTHAN — SEO UPDATE
========================================

इस पैकेज में 3 फाइलें हैं:
1. index.html — संशोधित मुख्य वेबसाइट
2. robots.txt — crawler निर्देश और sitemap location
3. sitemap.xml — वेबसाइट के मुख्य पेज का sitemap

महत्वपूर्ण:
- वेबसाइट एक single-page tool है। इसलिए sitemap में अभी केवल homepage रखा गया है।
- अलग-अलग 15 tool URLs नहीं बनाए गए हैं, क्योंकि वे अभी अलग वास्तविक HTML pages नहीं हैं।
- AI Worker URL को मौजूदा URL पर ही रखा गया है।
- Google में indexing की गारंटी कोई sitemap या code नहीं दे सकता।

GitHub पर लगाने का तरीका:
1. Repository खोलें: smn8832/school-sahayak-ai-rajasthan
2. पहले मौजूदा index.html डाउनलोड करके backup रखें।
3. इस पैकेज की index.html को repository के root में upload करके पुराने index.html को replace करें।
4. robots.txt और sitemap.xml को भी repository के root में upload/replace करें।
5. तीनों फाइलों के नाम ठीक इसी तरह रखें और Commit changes करें।
6. GitHub Pages पर site खुलने के बाद homepage, AI generation, copy, print और Word download जाँचें।
7. Search Console में sitemap URL एक बार submit करें:
   https://smn8832.github.io/school-sahayak-ai-rajasthan/sitemap.xml
8. URL Inspection में homepage का TEST LIVE URL करें। अगर live test ठीक हो, तभी एक बार Request Indexing करें।

सुरक्षा:
- इस वेबसाइट में AI Worker का public endpoint browser से call होता है। Worker पर rate limit/abuse protection और CORS configuration बनाए रखें।
- सरकारी आदेश/नियम/तिथि को आधिकारिक स्रोत से सत्यापित करें।
