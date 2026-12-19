const languageStorageKey = "simpleAmazonLanguage";
const countryStorageKey = "simpleAmazonCountry";

const countries = {
  IN: {
    name: "India",
    location: "Chennai 600119",
    flag: "🇮🇳",
    currency: "INR",
    region: "IN",
    exchangeRate: 1
  },
  US: {
    name: "United States",
    location: "United States",
    flag: "🇺🇸",
    currency: "USD",
    region: "US",
    exchangeRate: 1 / 83
  },
  GB: {
    name: "United Kingdom",
    location: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP",
    region: "GB",
    exchangeRate: 1 / 105
  }
};

const translations = {
  hi: {
    "Search Amazon.in": "Amazon.in खोजें",
    "Delivering to": "डिलीवरी स्थान:",
    "Update location": "स्थान बदलें",
    "Hello,": "नमस्ते,",
    "sign in": "साइन इन",
    "Account & Lists⌄": "खाता और सूचियाँ⌄",
    "Returns": "वापसी",
    "& Orders": "और ऑर्डर",
    "Cart": "कार्ट",
    "☰ All": "☰ सभी",
    "All": "सभी",
    "Mobiles": "मोबाइल",
    "Product not found": "उत्पाद नहीं मिला",
    "This product link is not available in the demo catalog.": "यह उत्पाद लिंक डेमो कैटलॉग में उपलब्ध नहीं है।",
    "Sorry, this product is not available in the demo catalog.": "यह उत्पाद डेमो कैटलॉग में उपलब्ध नहीं है।",
    "Browse the homepage": "होमपेज देखें",
    "Galaxy M17 5G smartphone": "Galaxy M17 5G स्मार्टफ़ोन",
    "A sample 5G phone listing for browsing and everyday use": "ब्राउज़िंग और रोज़मर्रा के उपयोग के लिए एक नमूना 5G फ़ोन सूची",
    "Browse skincare, cosmetics and everyday personal-care picks.": "स्किनकेयर, कॉस्मेटिक्स और रोज़मर्रा की देखभाल की चीज़ें देखें।",
    "Browse bicycles and outdoor gear for the whole family.": "पूरे परिवार के लिए साइकिल और आउटडोर सामान देखें।",
    "A gentle cleanser and moisturiser routine": "हल्के क्लींजर और मॉइस्चराइज़र की दिनचर्या",
    "Everyday colour and makeup basics": "रोज़मर्रा के रंग और मेकअप की बुनियादी चीज़ें",
    "Daily sun protection for your skincare routine": "आपकी स्किनकेयर दिनचर्या के लिए रोज़ाना धूप से सुरक्षा",
    "Brushes for a simple everyday makeup look": "रोज़मर्रा के मेकअप के लिए आसान ब्रश",
    "A lightweight laptop for study and browsing": "पढ़ाई और ब्राउज़िंग के लिए हल्का लैपटॉप",
    "A high-performance laptop for games and creative work": "गेम और रचनात्मक काम के लिए तेज़ लैपटॉप",
    "A versatile bicycle for rides around town": "शहर में सवारी के लिए बहुउपयोगी साइकिल",
    "A colourful cycle for young riders": "युवा सवारों के लिए रंगीन साइकिल",
    "Protective headgear for everyday cycling": "रोज़ाना साइकिल चलाने के लिए सुरक्षा हेलमेट",
    "Beauty & Personal Care": "सौंदर्य और व्यक्तिगत देखभाल",
    "Sports & Outdoors": "खेल और आउटडोर",
    "Skincare set": "त्वचा की देखभाल सेट",
    "Makeup essentials": "मेकअप की ज़रूरी चीज़ें",
    "Sunscreen": "सनस्क्रीन",
    "Makeup brushes": "मेकअप ब्रश",
    "Student laptop": "छात्रों का लैपटॉप",
    "Gaming laptop": "गेमिंग लैपटॉप",
    "Bicycle": "साइकिल",
    "Kids' bicycle": "बच्चों की साइकिल",
    "Cycling helmet": "साइकिलिंग हेलमेट",
    "under": "से कम",
    "Amazon Pay": "Amazon Pay",
    "Today's Deals": "आज के ऑफ़र",
    "Coupons": "कूपन",
    "Flights": "उड़ानें",
    "Customer Service": "ग्राहक सेवा",
    "Bestsellers": "बेस्टसेलर",
    "Audible": "Audible",
    "New Releases": "नई रिलीज़",
    "Computers": "कंप्यूटर",
    "Books": "किताबें",
    "Home & Kitchen": "घर और रसोई",
    "Deals under ₹499": "₹499 से कम के ऑफ़र",
    "Cashback Offers": "कैशबैक ऑफ़र",
    "Delivery Location": "डिलीवरी स्थान",
    "Current delivery location": "वर्तमान डिलीवरी स्थान",
    "Change your selected country/region from language settings.": "भाषा सेटिंग्स से अपना देश/क्षेत्र बदलें।",
    "Change country/region": "देश/क्षेत्र बदलें",
    "Language & Region": "भाषा और क्षेत्र",
    "Choose your preferred display language and shopping country here.": "यहाँ अपनी पसंदीदा भाषा और खरीदारी का देश चुनें।",
    "Your Orders": "आपके ऑर्डर",
    "Smartphones": "स्मार्टफ़ोन",
    "Popular phones for work and play": "काम और मनोरंजन के लिए लोकप्रिय फ़ोन",
    "Phone cases": "फ़ोन केस",
    "Cases and covers for everyday protection": "रोज़मर्रा की सुरक्षा के लिए केस और कवर",
    "Mobile accessories": "मोबाइल एक्सेसरीज़",
    "Chargers, cables and more": "चार्जर, केबल और बहुत कुछ",
    "See all deals": "सभी ऑफ़र देखें",
    "See cashback deals": "कैशबैक ऑफ़र देखें",
    "See accessory deals": "एक्सेसरी ऑफ़र देखें",
    "See more offers": "और ऑफ़र देखें",
    "Explore the latest collection": "नया कलेक्शन देखें",
    "*T&C apply": "*नियम और शर्तें लागू",
    "^Save extra with No Cost EMI": "^नो-कॉस्ट EMI के साथ अतिरिक्त बचत",
    "Your cart is ready for your next find.": "आपका कार्ट अगली खरीदारी के लिए तैयार है।",
    "Check out today's featured deals above.": "आज के चुनिंदा ऑफ़र ऊपर देखें।",
    "Delivery information": "डिलीवरी जानकारी",
    "Orders": "ऑर्डर",
    "More to explore": "और देखें",
    "Popular picks": "लोकप्रिय चीज़ें",
    "Browse more": "और देखें",
    "Explore smartphones, useful accessories and current mobile deals.": "स्मार्टफ़ोन, उपयोगी एक्सेसरीज़ और मोबाइल ऑफ़र देखें।",
    "Browse smartphones, useful accessories and current mobile deals.": "स्मार्टफ़ोन, उपयोगी एक्सेसरीज़ और मोबाइल ऑफ़र देखें।",
    "The demo delivery location is ": "डेमो डिलीवरी स्थान है: ",
    "Selected delivery destination: ": "चुना गया डिलीवरी स्थान: ",
    "Search category": "श्रेणी खोजें",
    "Customer reviews": "ग्राहक समीक्षाएँ",
    "(demo samples)": "(डेमो नमूने)",
    "Related products": "संबंधित उत्पाद",
    "3 sample reviews": "3 नमूना समीक्षाएँ",
    "out of 5 (demo rating)": "में से 5 (डेमो रेटिंग)",
    "Demo shopper": "डेमो खरीदार",
    "Good for everyday use": "रोज़मर्रा के उपयोग के लिए अच्छा",
    "Looks like a nice option": "अच्छा विकल्प लगता है",
    "Worth exploring": "देखने लायक",
    "This demo product looks useful for regular day-to-day needs.": "यह डेमो उत्पाद रोज़मर्रा की ज़रूरतों के लिए उपयोगी लगता है।",
    "The example description makes the product easy to compare.": "उदाहरण विवरण से उत्पाद की तुलना करना आसान होता है।",
    "This is placeholder feedback for demonstrating the review layout.": "यह समीक्षा का नमूना केवल डेमो दिखाने के लिए है।",
    "Product photo is illustrative and may not show the exact item. Demo reviews are sample content, not verified customer reviews. Photos from": "उत्पाद की तस्वीर उदाहरण के लिए है और सटीक वस्तु की नहीं हो सकती। डेमो समीक्षाएँ नमूना हैं, सत्यापित ग्राहक समीक्षाएँ नहीं। तस्वीरें",
    "Search": "खोजें",
    "Back to homepage": "होमपेज पर वापस जाएँ",
    "Return to the homepage": "होमपेज पर वापस जाएँ",
    "Your cart": "आपका कार्ट",
    "Explore featured deals": "चुनिंदा ऑफ़र देखें",
    "Explore more": "और देखें",
    "Min. 35% off": "कम से कम 35% छूट",
    "Mobiles, Computers": "मोबाइल, कंप्यूटर",
    "TV, Appliances, Electronics": "टीवी, उपकरण, इलेक्ट्रॉनिक्स",
    "Men's Fashion": "पुरुषों का फ़ैशन",
    "Women's Fashion": "महिलाओं का फ़ैशन",
    "Home, Kitchen, Pets": "घर, रसोई, पालतू जानवर",
    "Car, Motorbike, Industrial": "कार, मोटरसाइकिल, औद्योगिक",
    "Decrease quantity": "मात्रा घटाएँ",
    "Increase quantity": "मात्रा बढ़ाएँ",
    " added to your cart.": " कार्ट में जोड़ दिया गया।",
    "Item removed from your cart.": "चीज़ कार्ट से हटा दी गई।",
    "Could not add this item because its price is invalid.": "यह चीज़ नहीं जोड़ी जा सकी क्योंकि इसकी कीमत गलत है।",
    "Language and Country/Region": "भाषा और देश/क्षेत्र",
    "New Releases": "नई रिलीज़",
    "Fashion": "फ़ैशन",
    "Electronics": "इलेक्ट्रॉनिक्स",
    "Computers": "कंप्यूटर",
    "Books": "किताबें",
    "Car & Motorbike": "कार और मोटरसाइकिल",
    "Gift Cards": "गिफ्ट कार्ड",
    "Trending": "ट्रेंडिंग",
    "Digital Content and Devices": "डिजिटल सामग्री और डिवाइस",
    "Shop by Category": "श्रेणी के अनुसार खरीदें",
    "Help & Settings": "सहायता और सेटिंग्स",
    "Privacy & Security": "गोपनीयता और सुरक्षा",
    "Settings": "सेटिंग्स",
    "Deals": "ऑफ़र",
    "under ₹499*": "₹499 से कम*",
    "Free Delivery": "मुफ़्त डिलीवरी",
    "Easy Returns": "आसान वापसी",
    "Everyday finds at lovely prices": "रोज़मर्रा की चीज़ें शानदार कीमतों पर",
    "Galaxy M17 | Watch without any breaks": "Galaxy M17 | बिना रुकावट देखें",
    "Damage-free strips": "बिना नुकसान वाले स्ट्रिप्स",
    "Damage-free light strips": "बिना नुकसान वाली लाइट स्ट्रिप्स",
    "Starting": "शुरुआत",
    "Win up to": "पाएँ",
    "back": "वापस",
    "Deals on adult & kids cycles": "बड़ों और बच्चों की साइकिल पर ऑफ़र",
    "Everyday": "रोज़मर्रा",
    "Style Picks": "स्टाइल चुनें",
    "Fresh looks, great prices": "नए अंदाज़, शानदार कीमतें",
    "All under ₹499 | Fashion, home & more": "₹499 से कम | फ़ैशन, घर और बहुत कुछ",
    "Lowest prices on Amazon + Extra 15% cashback": "Amazon पर कम कीमतें + 15% अतिरिक्त कैशबैक",
    "Up to 70% off | Best deals on iPhone accessories": "70% तक छूट | iPhone एक्सेसरीज़ पर बेहतरीन ऑफ़र",
    "Everyday style": "रोज़मर्रा का स्टाइल",
    "Home essentials": "घर की ज़रूरी चीज़ें",
    "Festive outfits": "त्योहारों के कपड़े",
    "Fashion finds": "फ़ैशन की पसंद",
    "Phone cases": "फ़ोन केस",
    "Headphones": "हेडफ़ोन",
    "Home & kitchen": "घर और रसोई",
    "Daily essentials": "रोज़मर्रा की ज़रूरतें",
    "Save deal": "ऑफ़र सेव करें",
    "Remove saved deal": "सेव किया ऑफ़र हटाएँ",
    "Back to top": "ऊपर जाएँ",
    "Delivery": "डिलीवरी",
    "Language": "भाषा",
    "Your account": "आपका खाता",
    "Your orders": "आपके ऑर्डर",
    "Shopping cart": "शॉपिंग कार्ट",
    "Continue shopping": "खरीदारी जारी रखें",
    "Gift cards": "गिफ्ट कार्ड",
    "Help & customer service": "सहायता और ग्राहक सेवा",
    "Shop the homepage": "होमपेज पर जाएँ",
    "Explore Amazon.in": "Amazon.in देखें",
    "Popular picks": "लोकप्रिय चीज़ें",
    "Browse more": "और देखें",
    "Home": "होम",
    "Your Account": "आपका खाता",
    "Shopping Cart": "शॉपिंग कार्ट",
    "Your items": "आपकी चीज़ें",
    "Subtotal": "कुल राशि",
    "item": "चीज़",
    "items": "चीज़ें",
    "Add to cart": "कार्ट में जोड़ें",
    "Remove": "हटाएँ",
    "Sign in": "साइन इन",
    "Sign out": "साइन आउट",
    "Name": "नाम",
    "Password": "पासवर्ड",
    "Appearance": "दिखावट",
    "Choose the look you prefer. Your choice is saved in this browser.": "अपनी पसंद की थीम चुनें। आपकी पसंद इस ब्राउज़र में सेव होगी।",
    "Light theme": "लाइट थीम",
    "Dark theme": "डार्क थीम",
    "Account & sign-in": "खाता और साइन इन",
    "Manage demo account": "डेमो खाता प्रबंधित करें",
    "Privacy & security": "गोपनीयता और सुरक्षा",
    "Clear saved demo data": "सेव किया डेमो डेटा हटाएँ",
    "Language and Country/Region": "भाषा और देश/क्षेत्र",
    "Choose your display language and shopping country. Your choices are saved in this browser.": "अपनी भाषा और खरीदारी का देश चुनें। आपकी पसंद इस ब्राउज़र में सेव होगी।",
    "Country/Region": "देश/क्षेत्र",
    "United States": "संयुक्त राज्य",
    "United Kingdom": "यूनाइटेड किंगडम",
    "India": "भारत",
    "Apply preferences": "पसंद लागू करें",
    "Preferences saved.": "पसंद सेव हो गई।",
    "Demo price": "डेमो कीमत",
    "From": "से",
    "Under": "से कम",
    "result for": "परिणाम:",
    "results for": "परिणाम:",
    "Your cart is empty. Add products from any category to see them here.": "आपका कार्ट खाली है। यहाँ देखने के लिए किसी भी श्रेणी से चीज़ें जोड़ें।",
    "Review your items and update quantities below.": "अपनी चीज़ें देखें और नीचे मात्रा बदलें।",
    "This demo stores your display name, cart, theme, language and country only in this browser. Your password is never saved or sent to a server.": "यह डेमो आपका नाम, कार्ट, थीम, भाषा और देश केवल इसी ब्राउज़र में रखता है। आपका पासवर्ड कभी सेव या सर्वर पर नहीं भेजा जाता।",
    "Clear your saved demo name, cart, theme, language and country from this browser?": "क्या आप इस ब्राउज़र से अपना सेव किया डेमो नाम, कार्ट, थीम, भाषा और देश हटाना चाहते हैं?",
    "Saved demo data has been cleared.": "सेव किया डेमो डेटा हटा दिया गया।",
    "Prices outside India use a fixed demo exchange rate, not live currency rates.": "भारत के बाहर कीमतें डेमो विनिमय दर से दिखाई जाती हैं, लाइव दरों से नहीं।"
  },
  ta: {
    "Search Amazon.in": "Amazon.in-ஐத் தேடு",
    "Delivering to": "விநியோக இடம்:",
    "Update location": "இடத்தை மாற்று",
    "Hello,": "வணக்கம்,",
    "sign in": "உள்நுழை",
    "Account & Lists⌄": "கணக்கு மற்றும் பட்டியல்கள்⌄",
    "Returns": "திருப்பங்கள்",
    "& Orders": "மற்றும் ஆர்டர்கள்",
    "Cart": "கூடை",
    "☰ All": "☰ அனைத்தும்",
    "All": "அனைத்தும்",
    "Mobiles": "மொபைல்கள்",
    "Product not found": "தயாரிப்பு கிடைக்கவில்லை",
    "This product link is not available in the demo catalog.": "இந்த தயாரிப்பு இணைப்பு டெமோ பட்டியலில் இல்லை.",
    "Sorry, this product is not available in the demo catalog.": "இந்த தயாரிப்பு டெமோ பட்டியலில் இல்லை.",
    "Browse the homepage": "முகப்புப் பக்கத்தைப் பாருங்கள்",
    "Galaxy M17 5G smartphone": "Galaxy M17 5G ஸ்மார்ட்போன்",
    "A sample 5G phone listing for browsing and everyday use": "அன்றாடப் பயன்பாட்டிற்கான மாதிரி 5G தொலைபேசி பட்டியல்",
    "Browse skincare, cosmetics and everyday personal-care picks.": "சருமப் பராமரிப்பு, அழகுசாதனப் பொருட்கள் மற்றும் அன்றாடப் பராமரிப்புப் பொருட்களைப் பாருங்கள்.",
    "Browse bicycles and outdoor gear for the whole family.": "குடும்பத்திற்கான மிதிவண்டிகள் மற்றும் வெளிப்புற உபகரணங்களைப் பாருங்கள்.",
    "A gentle cleanser and moisturiser routine": "மென்மையான க்ளென்சர் மற்றும் மாய்ஸ்சரைசர் பராமரிப்பு",
    "Everyday colour and makeup basics": "அன்றாட மேக்கப் அடிப்படைப் பொருட்கள்",
    "Daily sun protection for your skincare routine": "சருமப் பராமரிப்பிற்கான தினசரி சூரியப் பாதுகாப்பு",
    "Brushes for a simple everyday makeup look": "எளிய அன்றாட மேக்கப் தோற்றத்திற்கான பிரஷ்கள்",
    "A lightweight laptop for study and browsing": "படிப்பு மற்றும் இணைய உலாவலுக்கான இலகுவான லேப்டாப்",
    "A high-performance laptop for games and creative work": "கேம்கள் மற்றும் படைப்புப் பணிக்கான உயர் செயல்திறன் லேப்டாப்",
    "A versatile bicycle for rides around town": "நகரச் சவாரிக்கான பல்துறை மிதிவண்டி",
    "A colourful cycle for young riders": "இளம் சவாரியாளர்களுக்கான வண்ணமயமான மிதிவண்டி",
    "Protective headgear for everyday cycling": "அன்றாட சைக்கிள் பயணத்திற்கான பாதுகாப்புத் தலைக்கவசம்",
    "Beauty & Personal Care": "அழகு மற்றும் தனிப்பட்ட பராமரிப்பு",
    "Sports & Outdoors": "விளையாட்டு மற்றும் வெளிப்புறம்",
    "Skincare set": "சருமப் பராமரிப்பு தொகுப்பு",
    "Makeup essentials": "அத்தியாவசிய மேக்கப் பொருட்கள்",
    "Sunscreen": "சன்ஸ்கிரீன்",
    "Makeup brushes": "மேக்கப் பிரஷ்கள்",
    "Student laptop": "மாணவர்களுக்கான லேப்டாப்",
    "Gaming laptop": "கேமிங் லேப்டாப்",
    "Bicycle": "மிதிவண்டி",
    "Kids' bicycle": "குழந்தைகள் மிதிவண்டி",
    "Cycling helmet": "சைக்கிள் ஹெல்மெட்",
    "under": "கீழ்",
    "Amazon Pay": "Amazon Pay",
    "Today's Deals": "இன்றைய சலுகைகள்",
    "Coupons": "கூப்பன்கள்",
    "Flights": "விமானங்கள்",
    "Customer Service": "வாடிக்கையாளர் சேவை",
    "Bestsellers": "அதிகம் விற்பவை",
    "Audible": "Audible",
    "New Releases": "புதிய வெளியீடுகள்",
    "Computers": "கணினிகள்",
    "Books": "புத்தகங்கள்",
    "Home & Kitchen": "வீடு மற்றும் சமையலறை",
    "Deals under ₹499": "₹499-க்குக் கீழ் சலுகைகள்",
    "Cashback Offers": "கேஷ்பேக் சலுகைகள்",
    "Delivery Location": "விநியோக இடம்",
    "Current delivery location": "தற்போதைய விநியோக இடம்",
    "Change your selected country/region from language settings.": "மொழி அமைப்புகளில் உங்கள் நாட்டை/பகுதியை மாற்றவும்.",
    "Change country/region": "நாடு/பகுதியை மாற்று",
    "Language & Region": "மொழி மற்றும் பகுதி",
    "Choose your preferred display language and shopping country here.": "உங்களுக்கு விருப்பமான காட்சிமொழி மற்றும் ஷாப்பிங் நாட்டை இங்கே தேர்ந்தெடுக்கவும்.",
    "Your Orders": "உங்கள் ஆர்டர்கள்",
    "Smartphones": "ஸ்மார்ட்போன்கள்",
    "Popular phones for work and play": "வேலைக்கும் பொழுதுபோக்கிற்கும் பிரபலமான தொலைபேசிகள்",
    "Phone cases": "தொலைபேசி உறைகள்",
    "Cases and covers for everyday protection": "அன்றாடப் பாதுகாப்பிற்கான உறைகள்",
    "Mobile accessories": "மொபைல் உபகரணங்கள்",
    "Chargers, cables and more": "சார்ஜர்கள், கேபிள்கள் மற்றும் பல",
    "See all deals": "அனைத்து சலுகைகளையும் பாருங்கள்",
    "See cashback deals": "கேஷ்பேக் சலுகைகளைப் பாருங்கள்",
    "See accessory deals": "உபகரணச் சலுகைகளைப் பாருங்கள்",
    "See more offers": "மேலும் சலுகைகளைப் பாருங்கள்",
    "Explore the latest collection": "புதிய தொகுப்பைப் பாருங்கள்",
    "*T&C apply": "*விதிமுறைகள் பொருந்தும்",
    "^Save extra with No Cost EMI": "^கூடுதல் சேமிப்புக்கு நோ-காஸ்ட் EMI",
    "Your cart is ready for your next find.": "உங்கள் அடுத்த வாங்குதலுக்குக் கூடை தயாராக உள்ளது.",
    "Check out today's featured deals above.": "இன்றைய சிறப்புச் சலுகைகளை மேலே பாருங்கள்.",
    "Delivery information": "விநியோகத் தகவல்",
    "Orders": "ஆர்டர்கள்",
    "More to explore": "மேலும் பார்க்க",
    "Popular picks": "பிரபலமான தேர்வுகள்",
    "Browse more": "மேலும் பாருங்கள்",
    "Browse smartphones, useful accessories and current mobile deals.": "ஸ்மார்ட்போன்கள், உபகரணங்கள் மற்றும் மொபைல் சலுகைகளைப் பாருங்கள்.",
    "The demo delivery location is ": "டெமோ விநியோக இடம்: ",
    "Selected delivery destination: ": "தேர்ந்தெடுத்த விநியோக இடம்: ",
    "Search category": "வகையைத் தேடு",
    "Customer reviews": "வாடிக்கையாளர் மதிப்புரைகள்",
    "(demo samples)": "(டெமோ மாதிரிகள்)",
    "Related products": "தொடர்புடைய பொருட்கள்",
    "3 sample reviews": "3 மாதிரி மதிப்புரைகள்",
    "out of 5 (demo rating)": "க்கு 5 (டெமோ மதிப்பீடு)",
    "Demo shopper": "டெமோ வாடிக்கையாளர்",
    "Good for everyday use": "அன்றாடப் பயன்பாட்டிற்கு நல்லது",
    "Looks like a nice option": "நல்ல தேர்வாகத் தெரிகிறது",
    "Worth exploring": "பார்க்கத் தகுந்தது",
    "This demo product looks useful for regular day-to-day needs.": "இந்த டெமோ பொருள் அன்றாடத் தேவைகளுக்கு பயனுள்ளதாகத் தெரிகிறது.",
    "The example description makes the product easy to compare.": "எடுத்துக்காட்டு விளக்கம் பொருளை ஒப்பிடுவதை எளிதாக்குகிறது.",
    "This is placeholder feedback for demonstrating the review layout.": "மதிப்புரை வடிவத்தைக் காட்டுவதற்கான மாதிரி கருத்து இது.",
    "Product photo is illustrative and may not show the exact item. Demo reviews are sample content, not verified customer reviews. Photos from": "தயாரிப்புப் படம் எடுத்துக்காட்டு மட்டுமே; உண்மையான பொருளாக இருக்க வேண்டியதில்லை. டெமோ மதிப்புரைகள் மாதிரிகள்; சரிபார்க்கப்பட்ட வாடிக்கையாளர் மதிப்புரைகள் அல்ல. படங்கள்",
    "Search": "தேடு",
    "Back to homepage": "முகப்புப் பக்கத்திற்குத் திரும்பு",
    "Return to the homepage": "முகப்புப் பக்கத்திற்குத் திரும்பு",
    "Your cart": "உங்கள் கூடை",
    "Explore featured deals": "சிறப்புச் சலுகைகளைப் பாருங்கள்",
    "Explore more": "மேலும் பாருங்கள்",
    "Min. 35% off": "குறைந்தது 35% தள்ளுபடி",
    "Mobiles, Computers": "மொபைல்கள், கணினிகள்",
    "TV, Appliances, Electronics": "டிவி, சாதனங்கள், மின்னணுவியல்",
    "Men's Fashion": "ஆண்கள் ஆடை",
    "Women's Fashion": "பெண்கள் ஆடை",
    "Home, Kitchen, Pets": "வீடு, சமையலறை, செல்லப்பிராணிகள்",
    "Car, Motorbike, Industrial": "கார், மோட்டார் சைக்கிள், தொழில்துறை",
    "Decrease quantity": "அளவைக் குறை",
    "Increase quantity": "அளவை அதிகரி",
    " added to your cart.": " கூடையில் சேர்க்கப்பட்டது.",
    "Item removed from your cart.": "பொருள் கூடையிலிருந்து நீக்கப்பட்டது.",
    "Could not add this item because its price is invalid.": "விலை தவறாக உள்ளதால் இந்தப் பொருளைச் சேர்க்க முடியவில்லை.",
    "Language and Country/Region": "மொழி மற்றும் நாடு/பகுதி",
    "Today's Deals": "இன்றைய சலுகைகள்",
    "Coupons": "கூப்பன்கள்",
    "Flights": "விமானங்கள்",
    "Customer Service": "வாடிக்கையாளர் சேவை",
    "Bestsellers": "அதிகம் விற்பவை",
    "New Releases": "புதிய வெளியீடுகள்",
    "Fashion": "ஆடை",
    "Electronics": "மின்னணுவியல்",
    "Computers": "கணினிகள்",
    "Books": "புத்தகங்கள்",
    "Car & Motorbike": "கார் மற்றும் மோட்டார் சைக்கிள்",
    "Gift Cards": "பரிசு அட்டைகள்",
    "Trending": "பிரபலமானவை",
    "Digital Content and Devices": "டிஜிட்டல் உள்ளடக்கம் மற்றும் சாதனங்கள்",
    "Shop by Category": "வகையின்படி வாங்குங்கள்",
    "Help & Settings": "உதவி மற்றும் அமைப்புகள்",
    "Privacy & Security": "தனியுரிமை மற்றும் பாதுகாப்பு",
    "Settings": "அமைப்புகள்",
    "Deals": "சலுகைகள்",
    "under ₹499*": "₹499-க்குக் கீழ்*",
    "Free Delivery": "இலவச விநியோகம்",
    "Easy Returns": "எளிய திருப்பம்",
    "Everyday finds at lovely prices": "அன்றாடப் பொருட்கள் சிறந்த விலையில்",
    "Galaxy M17 | Watch without any breaks": "Galaxy M17 | தடையின்றிப் பாருங்கள்",
    "Damage-free strips": "சேதமில்லா ஸ்ட்ரிப்புகள்",
    "Damage-free light strips": "சேதமில்லா விளக்கு ஸ்ட்ரிப்புகள்",
    "Starting": "தொடக்கம்",
    "Win up to": "வென்றிடுங்கள்",
    "back": "திரும்ப",
    "Deals on adult & kids cycles": "பெரியோர் மற்றும் குழந்தைகள் சைக்கிள்களுக்கு சலுகை",
    "Everyday": "அன்றாட",
    "Style Picks": "ஸ்டைல் தேர்வுகள்",
    "Fresh looks, great prices": "புதிய தோற்றம், சிறந்த விலை",
    "All under ₹499 | Fashion, home & more": "₹499-க்குள் | ஆடை, வீடு மற்றும் பல",
    "Lowest prices on Amazon + Extra 15% cashback": "Amazon-ல் குறைந்த விலை + கூடுதல் 15% கேஷ்பேக்",
    "Up to 70% off | Best deals on iPhone accessories": "70% வரை தள்ளுபடி | iPhone உபகரணங்களுக்கு சிறந்த சலுகைகள்",
    "Everyday style": "அன்றாட ஸ்டைல்",
    "Home essentials": "வீட்டு அத்தியாவசியங்கள்",
    "Festive outfits": "பண்டிகை ஆடைகள்",
    "Fashion finds": "ஆடைத் தேர்வுகள்",
    "Phone cases": "தொலைபேசி உறைகள்",
    "Headphones": "ஹெட்ஃபோன்கள்",
    "Home & kitchen": "வீடு மற்றும் சமையலறை",
    "Daily essentials": "தினசரி அத்தியாவசியங்கள்",
    "Add to cart": "கூடையில் சேர்",
    "Save deal": "சலுகையைச் சேமி",
    "Remove saved deal": "சேமித்த சலுகையை நீக்கு",
    "Back to top": "மேலே செல்",
    "Delivery": "விநியோகம்",
    "Language": "மொழி",
    "Your account": "உங்கள் கணக்கு",
    "Your orders": "உங்கள் ஆர்டர்கள்",
    "Shopping cart": "ஷாப்பிங் கூடை",
    "Continue shopping": "ஷாப்பிங்கைத் தொடரவும்",
    "Gift cards": "பரிசு அட்டைகள்",
    "Help & customer service": "உதவி மற்றும் வாடிக்கையாளர் சேவை",
    "Shop the homepage": "முகப்புப் பக்கத்திற்குச் செல்",
    "Explore Amazon.in": "Amazon.in-ஐப் பாருங்கள்",
    "Popular picks": "பிரபலமான தேர்வுகள்",
    "Browse more": "மேலும் பாருங்கள்",
    "Home": "முகப்பு",
    "Your Account": "உங்கள் கணக்கு",
    "Shopping Cart": "ஷாப்பிங் கூடை",
    "Your items": "உங்கள் பொருட்கள்",
    "Subtotal": "கூட்டுத்தொகை",
    "item": "பொருள்",
    "items": "பொருட்கள்",
    "Remove": "நீக்கு",
    "Sign in": "உள்நுழை",
    "Sign out": "வெளியேறு",
    "Name": "பெயர்",
    "Password": "கடவுச்சொல்",
    "Appearance": "தோற்றம்",
    "Choose the look you prefer. Your choice is saved in this browser.": "விரும்பிய தீமையைத் தேர்ந்தெடுக்கவும். உங்கள் தேர்வு இந்த உலாவியில் சேமிக்கப்படும்.",
    "Light theme": "ஒளி தீம்",
    "Dark theme": "இருண்ட தீம்",
    "Account & sign-in": "கணக்கு மற்றும் உள்நுழைவு",
    "Manage demo account": "டெமோ கணக்கை நிர்வகி",
    "Privacy & security": "தனியுரிமை மற்றும் பாதுகாப்பு",
    "Clear saved demo data": "சேமித்த டெமோ தரவை நீக்கு",
    "Language and Country/Region": "மொழி மற்றும் நாடு/பகுதி",
    "Choose your display language and shopping country. Your choices are saved in this browser.": "காட்சிமொழி மற்றும் ஷாப்பிங் நாட்டைத் தேர்ந்தெடுக்கவும். உங்கள் தேர்வுகள் இந்த உலாவியில் சேமிக்கப்படும்.",
    "Country/Region": "நாடு/பகுதி",
    "United States": "அமெரிக்கா",
    "United Kingdom": "ஐக்கிய இராச்சியம்",
    "India": "இந்தியா",
    "Apply preferences": "விருப்பங்களைப் பயன்படுத்து",
    "Preferences saved.": "விருப்பங்கள் சேமிக்கப்பட்டன.",
    "Demo price": "டெமோ விலை",
    "From": "முதல்",
    "Under": "கீழ்",
    "result for": "முடிவு:",
    "results for": "முடிவுகள்:",
    "Your cart is empty. Add products from any category to see them here.": "உங்கள் கூடை காலியாக உள்ளது. இங்கே பார்க்க ஏதேனும் வகையிலிருந்து பொருட்களைச் சேர்க்கவும்.",
    "Review your items and update quantities below.": "உங்கள் பொருட்களைப் பார்த்து அளவுகளை மாற்றவும்.",
    "This demo stores your display name, cart, theme, language and country only in this browser. Your password is never saved or sent to a server.": "இந்த டெமோ உங்கள் பெயர், கூடை, தீம், மொழி மற்றும் நாட்டை இந்த உலாவியில் மட்டுமே சேமிக்கிறது. கடவுச்சொல் சேமிக்கப்படவோ சர்வருக்கு அனுப்பப்படவோ மாட்டாது.",
    "Clear your saved demo name, cart, theme, language and country from this browser?": "இந்த உலாவியிலிருந்து சேமித்த பெயர், கூடை, தீம், மொழி மற்றும் நாட்டை நீக்கவா?",
    "Saved demo data has been cleared.": "சேமித்த டெமோ தரவு நீக்கப்பட்டது.",
    "Prices outside India use a fixed demo exchange rate, not live currency rates.": "இந்தியாவுக்கு வெளியே உள்ள விலைகள் நிலையான டெமோ மாற்று விகிதத்தைப் பயன்படுத்துகின்றன; நேரடி விகிதம் அல்ல."
  }
};

const languageSelect = document.querySelector("#site-language");
const countrySelect = document.querySelector("#site-country");
const saveLocaleButton = document.querySelector("#save-locale");
const localeMessage = document.querySelector("#locale-message");
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
let selectedLanguage = ["en", "hi", "ta"].includes(localStorage.getItem(languageStorageKey))
  ? localStorage.getItem(languageStorageKey)
  : "en";
let selectedCountry = ["IN", "US", "GB"].includes(localStorage.getItem(countryStorageKey))
  ? localStorage.getItem(countryStorageKey)
  : "IN";
let originalDocumentTitle = document.title;

function translateText(text) {
  const dictionary = translations[selectedLanguage];
  if (!dictionary) {
    return text;
  }

  if (dictionary[text]) {
    return dictionary[text];
  }

  let translated = text;
  Object.keys(dictionary).sort(function (first, second) {
    return second.length - first.length;
  }).forEach(function (english) {
    if (/^[A-Za-z]+$/.test(english)) {
      const escaped = english.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const wordPattern = new RegExp("(^|[^A-Za-z])" + escaped + "(?=$|[^A-Za-z])", "g");
      translated = translated.replace(wordPattern, function (match, boundary) {
        return boundary + dictionary[english];
      });
    } else {
      translated = translated.split(english).join(dictionary[english]);
    }
  });
  return translated;
}

function formatCurrency(rupeeAmount) {
  const country = countries[selectedCountry] || countries.IN;
  const locale = selectedLanguage + "-" + country.region;
  const amount = rupeeAmount * country.exchangeRate;
  const digits = country.currency === "INR" ? 0 : 2;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: country.currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(amount);
}

function formatPrice(rupeeAmount, prefix) {
  const cleanPrefix = (prefix || "").replace(/[₹$£]/g, "");
  return translateText(cleanPrefix) + formatCurrency(rupeeAmount);
}

function translateTextNode(node) {
  if (!originalText.has(node)) {
    originalText.set(node, node.nodeValue);
  }

  const source = originalText.get(node);
  const leadingSpace = source.match(/^\s*/)[0];
  const trailingSpace = source.match(/\s*$/)[0];
  const text = source.trim();
  if (!text) {
    return;
  }
  const translated = translateText(text);
  const result = leadingSpace + translated + trailingSpace;

  if (node.nodeValue !== result) {
    node.nodeValue = result;
  }
}

function translateElementAttributes(element) {
  ["placeholder", "aria-label", "title"].forEach(function (attribute) {
    const value = element.getAttribute(attribute);
    if (value === null) {
      return;
    }

    let saved = originalAttributes.get(element);
    if (!saved) {
      saved = {};
      originalAttributes.set(element, saved);
    }
    if (!(attribute in saved)) {
      saved[attribute] = value;
    }

    const translated = translateText(saved[attribute]);
    if (value !== translated) {
      element.setAttribute(attribute, translated);
    }
  });
}

function translateDocumentText() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    translateTextNode(node);
    node = walker.nextNode();
  }

  document.querySelectorAll("*").forEach(translateElementAttributes);
  document.title = translateText(originalDocumentTitle);
}

function updateLocaleDisplay() {
  const country = countries[selectedCountry] || countries.IN;
  const languageCodes = { en: "EN", hi: "HI", ta: "TA" };
  const languageNames = { en: "English", hi: "हिन्दी", ta: "தமிழ்" };

  document.querySelectorAll("#delivery-location, #footer-delivery-location, #delivery-page-location").forEach(function (element) {
    if (element.textContent !== country.location) {
      element.textContent = country.location;
    }
  });
  document.querySelectorAll("#country-flag").forEach(function (element) {
    element.textContent = country.flag;
  });
  document.querySelectorAll("#language-code").forEach(function (element) {
    element.textContent = languageCodes[selectedLanguage] || "EN";
  });
  const localeSummary = document.querySelector("#footer-locale-summary");
  if (localeSummary) {
    const summary =
      languageNames[selectedLanguage] + " (" + languageCodes[selectedLanguage] + ") · " +
      translateText(country.name);
    if (localeSummary.textContent !== summary) {
      localeSummary.textContent = summary;
    }
  }
  if (languageSelect) {
    languageSelect.value = selectedLanguage;
  }
  if (countrySelect) {
    countrySelect.value = selectedCountry;
  }
}

function updatePrices() {
  document.querySelectorAll("[data-price-inr]").forEach(function (element) {
    const amount = Number(element.dataset.priceInr);
    const prefix = element.dataset.pricePrefix || "";
    const price = formatPrice(amount, prefix);

    if (element.textContent !== price) {
      element.textContent = price;
    }
  });
}

function getDeliveryLocation() {
  return (countries[selectedCountry] || countries.IN).location;
}

function applyLocale() {
  const country = countries[selectedCountry] || countries.IN;
  document.documentElement.lang = selectedLanguage + "-" + country.region;
  updateLocaleDisplay();
  translateDocumentText();
  updatePrices();
}

if (saveLocaleButton && languageSelect && countrySelect) {
  saveLocaleButton.addEventListener("click", function () {
    selectedLanguage = languageSelect.value;
    selectedCountry = countrySelect.value;
    localStorage.setItem(languageStorageKey, selectedLanguage);
    localStorage.setItem(countryStorageKey, selectedCountry);
    if (localeMessage) {
      localeMessage.textContent = "Preferences saved.";
    }
    applyLocale();
  });
}

window.addEventListener("storage", function (event) {
  if (event.key === languageStorageKey || event.key === countryStorageKey) {
    const storedLanguage = localStorage.getItem(languageStorageKey);
    const storedCountry = localStorage.getItem(countryStorageKey);
    selectedLanguage = ["en", "hi", "ta"].includes(storedLanguage) ? storedLanguage : "en";
    selectedCountry = ["IN", "US", "GB"].includes(storedCountry) ? storedCountry : "IN";
    applyLocale();
  }
});

const localizationObserver = new MutationObserver(function (records) {
  records.forEach(function (record) {
    record.addedNodes.forEach(function (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        translateTextNode(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        let textNode = walker.nextNode();
        while (textNode) {
          translateTextNode(textNode);
          textNode = walker.nextNode();
        }
        translateElementAttributes(node);
        node.querySelectorAll("*").forEach(translateElementAttributes);
      }
    });
  });
});

window.shopLocale = {
  formatCurrency: formatCurrency,
  formatPrice: formatPrice,
  getDeliveryLocation: getDeliveryLocation,
  translate: translateText,
  refresh: applyLocale,
  reset: function () {
    localStorage.removeItem(languageStorageKey);
    localStorage.removeItem(countryStorageKey);
    selectedLanguage = "en";
    selectedCountry = "IN";
    applyLocale();
  },
  setDocumentTitle: function (title) {
    originalDocumentTitle = title;
    document.title = translateText(originalDocumentTitle);
  }
};

applyLocale();
localizationObserver.observe(document.body, { childList: true, subtree: true });
