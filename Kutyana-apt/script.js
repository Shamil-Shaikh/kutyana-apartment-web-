// Kutyana Apartment Interactive Dashboard Logic

// Global Application State
const appState = {
    currentLanguage: 'ur', // Default to Urdu as the user requested in Urdu!
    activeBlock: 'A',
    activeFlat: null,
    activeParkingSlot: null
};

// Bilingual Translation Dictionary
const translations = {
    en: {
        appName: "Kutyana Apartment",
        navHome: "Home",
        navBlocks: "Blocks Explorer",
        navParking: "Parking Area",
        navLocation: "Location",
        navContact: "Inquiry",
        
        heroTag: "Premium Residence in Karachi",
        heroTitle: "Premium Living At <span>Kutyana Apartment</span>",
        heroDesc: "A modern, secure, and family-oriented residential complex featuring beautiful Block A, Block B, and Block C apartments. Designed with dedicated basement parking, round-the-clock facilities, and a central location in Gurumandir.",
        heroBtnExplore: "Explore Blocks",
        heroBtnVisit: "Book a Visit",
        
        statBlocks: "Blocks",
        statFloors: "Floors / Block",
        statParking: "Parking Spots",
        
        ovTitle: "Unmatched Location, <span>Premium Conveniences</span>",
        ovDesc: "Located in the highly connected and vibrant neighborhood of Gurumandir (Meerut Kabba Wali Gali). Kutyana Apartment is perfectly situated near major healthcare facilities, educational institutes, and the city's culinary heart.",
        ovFeatureWater: "24/7 Water Supply",
        ovFeatureSecurity: "CCTV & Security",
        ovFeatureGas: "Dedicated Gas Connections",
        ovFeatureElectricity: "Standby Generator",
        
        locationHeader: "Gurumandir, Meerut Kabba Wali Gali",
        locationLandmark1: "Gurumandir Chowk",
        locationLandmark2: "Meerut Kabab House",
        locationNear: "Adjacent to",
        locationCity: "Karachi, Pakistan",
        
        blockExplorerTitle: "Interactive <span>Blocks Explorer</span>",
        blockTag: "Select a Block to view active floors & flats",
        btnBlockA: "Block A",
        btnBlockB: "Block B",
        btnBlockC: "Block C",
        
        floor4: "4th Floor",
        floor3: "3rd Floor",
        floor2: "2nd Floor",
        floor1: "1st Floor",
        
        legendAvailable: "Available",
        legendOccupied: "Occupied",
        legendReserved: "Reserved",
        
        sidebarHeading: "Apartment Specs",
        sidebarInstruction: "Click on any apartment flat to view detailed floor plans, pricing, and availability.",
        specFlatNum: "Flat Number",
        specType: "Apartment Type",
        specStatus: "Current Status",
        specRooms: "Bedrooms & Baths",
        specPrice: "Monthly Rent / Price",
        specFeatures: "Key Features",
        btnBookFlat: "Inquire About This Flat",
        
        parkingTitle: "Interactive <span>Parking Layout</span>",
        parkingTag: "Secure ground & basement parking zone",
        parkingStatAvailable: "Vacant Slots: <span>10</span>",
        parkingStatTotal: "Total Slots: <span>24</span>",
        parkingDriveway: "Central Driveway & Access Road",
        parkingInstruct: "Select a parking slot to view allocation details.",
        parkingLabelSlot: "Parking Slot",
        parkingLabelStatus: "Status",
        parkingLabelAlloc: "Allocated To",
        parkingLabelVehicle: "Permitted Vehicle",
        parkingFeatureCCTV: "24/7 CCTV Monitoring",
        parkingFeatureGuard: "Dedicated Security Guards",
        parkingFeatureEntry: "Ramp & Electronic Entry Gate",
        
        contactTitle: "Get in Touch / <span>Schedule a Visit</span>",
        contactName: "Your Full Name",
        contactPhone: "Phone Number",
        contactEmail: "Email Address (Optional)",
        contactMsg: "Your Message / Query",
        contactPlaceholderMsg: "I want to inquire about...",
        contactSelectBlock: "Select Block",
        contactSelectFloor: "Select Floor",
        btnSubmit: "Submit Inquiry",
        
        contactInfoHeading: "Contact Details",
        infoAddressTitle: "Our Location",
        infoAddressDesc: "Kutyana Apartment, Meerut Kabba Wali Gali, Gurumandir, Karachi, Pakistan",
        infoPhoneTitle: "Call Booking Office",
        infoPhoneDesc: "+92 21 34567890 / +92 300 1234567",
        infoEmailTitle: "Official Email",
        infoEmailDesc: "info@kutyana-apartment.com",
        
        copyright: "© 2026 Kutyana Apartment. All rights reserved.",
        terms: "Terms of Use",
        privacy: "Privacy Policy",
        
        // Dynamic JavaScript states
        availableText: "Available",
        occupiedText: "Occupied",
        reservedText: "Reserved",
        flatSelectedMsg: "Flat Details Loaded",
        formSuccess: "Thank you! Our booking officer will contact you shortly.",
        bhkType: "BHK",
        bedText: "Bedrooms",
        bathText: "Bathrooms",
        rentPkr: "PKR / month",
        pricePkr: "PKR (Total)",
        westOpen: "West Open",
        cornerFlat: "Corner Unit",
        roadFacing: "Road Facing",
        quietUnit: "Quiet Courtyard Facing",
        assignedToBlock: "Assigned to Block",
        guestSpot: "Guest Spot",
        anyCar: "Registered Sedan/SUV",
        emptySpot: "No Vehicle Parked",
        activeSpotText: "Spot details loaded."
    },
    ur: {
        appName: "کتیانہ اپارٹمنٹ",
        navHome: "ہوم",
        navBlocks: "بلاکس کی تفصیلات",
        navParking: "پارکنگ ایریا",
        navLocation: "لوکیشن",
        navContact: "رابطہ کریں",
        
        heroTag: "کراچی میں رہائش کا بہترین انتخاب",
        heroTitle: "پرامن اور معیاری زندگی <span>کتیانہ اپارٹمنٹ</span> میں",
        heroDesc: "ایک جدید، محفوظ اور فیملی کے لیے موزوں رہائشی پروجیکٹ جس میں بلاک A، بلاک B اور بلاک C شامل ہیں۔ اس اپارٹمنٹ میں وسیع پارکنگ ایریا، 24 گھنٹے سہولیات اور گرومندر کی بہترین لوکیشن موجود ہے۔",
        heroBtnExplore: "بلاکس دیکھیں",
        heroBtnVisit: "ویزٹ بک کریں",
        
        statBlocks: "کل بلاکس",
        statFloors: "منزلیں / ہر بلاک",
        statParking: "پارکنگ کی جگہیں",
        
        ovTitle: "بہترین لوکیشن، <span>جدید ترین سہولیات</span>",
        ovDesc: "کتیانہ اپارٹمنٹ گرومندر کی مشہور میرٹھ کباب والی گلی میں واقع ہے۔ یہ پروجیکٹ شہر کے وسط میں ہونے کی وجہ سے ہسپتالوں، تعلیمی اداروں اور مشہور کھانے پینے کے مراکز کے بالکل قریب ہے۔",
        ovFeatureWater: "24 گھنٹے پانی کی فراہمی",
        ovFeatureSecurity: "سی سی ٹی وی کیمرے اور گارڈز",
        ovFeatureGas: "گیس کنکشن کی سہولت",
        ovFeatureElectricity: "بیک اپ جنریٹر",
        
        locationHeader: "گرومندر، میرٹھ کباب والی گلی",
        locationLandmark1: "گرومندر چورنگی",
        locationLandmark2: "میرٹھ کباب ہاؤس",
        locationNear: "کے بالکل قریب",
        locationCity: "کراچی، پاکستان",
        
        blockExplorerTitle: "انٹرایکٹو <span>بلاکس گائیڈ</span>",
        blockTag: "ہر بلاک کی منزلیں اور فلیٹس دیکھنے کے لیے بلاک کا انتخاب کریں",
        btnBlockA: "بلاک A",
        btnBlockB: "بلاک B",
        btnBlockC: "بلاک C",
        
        floor4: "چوتھی منزل (4th Floor)",
        floor3: "تیسری منزل (3rd Floor)",
        floor2: "دوسری منزل (2nd Floor)",
        floor1: "پہلی منزل (1st Floor)",
        
        legendAvailable: "دستیاب فلیٹ",
        legendOccupied: "بک شدہ / مقیم فلیٹ",
        legendReserved: "بکنگ کے لیے محفوظ",
        
        sidebarHeading: "فلیٹ کی معلومات",
        sidebarInstruction: "کسی بھی فلیٹ پر کلک کر کے اس کے بیڈ رومز، کرایہ اور بکنگ کی معلومات حاصل کریں۔",
        specFlatNum: "فلیٹ نمبر",
        specType: "فلیٹ کی قسم",
        specStatus: "موجودہ حالت",
        specRooms: "کمرے اور باتھ روم",
        specPrice: "ماہانہ کرایہ / قیمت",
        specFeatures: "اہم خصوصیات",
        btnBookFlat: "اس فلیٹ کے بارے میں پوچھیں",
        
        parkingTitle: "انٹرایکٹو <span>پارکنگ ایریا</span>",
        parkingTag: "محفوظ بیسمنٹ اور گراؤنڈ پارکنگ کا نقشہ",
        parkingStatAvailable: "خالی جگہ: <span>10</span>",
        parkingStatTotal: "کل جگہ: <span>24</span>",
        parkingDriveway: "مرکزی راستہ (Driveway)",
        parkingInstruct: "کسی بھی پارکنگ سلاٹ پر کلک کر کے اس کی الاٹمنٹ چیک کریں۔",
        parkingLabelSlot: "پارکنگ نمبر",
        parkingLabelStatus: "حالت",
        parkingLabelAlloc: "الاٹ شدہ بلاک/فیملی",
        parkingLabelVehicle: "گاڑی کی قسم",
        parkingFeatureCCTV: "24 گھنٹے کیمروں کی نگرانی",
        parkingFeatureGuard: "مستعد سیکیورٹی گارڈز",
        parkingFeatureEntry: "ریمپ اور الیکٹرانک انٹری گیٹ",
        
        contactTitle: "رابطہ کریں اور <span>ویزٹ شیڈول کریں</span>",
        contactName: "آپ کا پورا نام",
        contactPhone: "فون نمبر",
        contactEmail: "ای میل (آپشنل)",
        contactMsg: "آپ کا پیغام",
        contactPlaceholderMsg: "میں معلومات حاصل کرنا چاہتا ہوں...",
        contactSelectBlock: "بلاک کا انتخاب کریں",
        contactSelectFloor: "منزل کا انتخاب کریں",
        btnSubmit: "پیغام بھیجیں",
        
        contactInfoHeading: "معلومات کا دفتر",
        infoAddressTitle: "ہمارا پتہ",
        infoAddressDesc: "کتیانہ اپارٹمنٹ، میرٹھ کباب والی گلی، گرومندر، کراچی، پاکستان",
        infoPhoneTitle: "بکنگ آفس فون",
        infoPhoneDesc: "+92 21 34567890 / +92 300 1234567",
        infoEmailTitle: "آفیشل ای میل",
        infoEmailDesc: "info@kutyana-apartment.com",
        
        copyright: "© 2026 کتیانہ اپارٹمنٹ۔ جملہ حقوق محفوظ ہیں۔",
        terms: "شرائط و ضوابط",
        privacy: "رازداری کی پالیسی",
        
        // Dynamic JavaScript states
        availableText: "دستیاب ہے",
        occupiedText: "بک ہو چکا ہے",
        reservedText: "محفوظ ہے",
        flatSelectedMsg: "فلیٹ کی تفصیلات لوڈ ہو گئیں",
        formSuccess: "شکریہ! ہمارا نمائندہ جلد ہی آپ سے رابطہ کرے گا۔",
        bhkType: "بیڈ فلیٹ",
        bedText: "بیڈ رومز",
        bathText: "باتھ رومز",
        rentPkr: "روپے / ماہانہ",
        pricePkr: "روپے (کل قیمت)",
        westOpen: "ویسٹ اوپن (کھلی ہوا)",
        cornerFlat: "کارنر فلیٹ",
        roadFacing: "روڈ فیسنگ",
        quietUnit: "پرسکون اندرونی گلی",
        assignedToBlock: "بلاک کے لیے مخصوص",
        guestSpot: "مہمانوں کے لیے مخصوص",
        anyCar: "رجسٹرڈ گاڑی (کار/ایس یو وی)",
        emptySpot: "کوئی گاڑی موجود نہیں",
        activeSpotText: "پارکنگ سلاٹ کی تفصیلات لوڈ ہو گئیں۔"
    }
};

// Generates simulated apartment floors dataset
const generateApartmentData = () => {
    const data = {};
    const blocks = ['A', 'B', 'C'];
    const flatTypes = ['2 BHK', '3 BHK', '4 BHK'];
    const featuresList = ['westOpen', 'cornerFlat', 'roadFacing', 'quietUnit'];
    
    blocks.forEach(block => {
        data[block] = [];
        // 4 Floors (1st, 2nd, 3rd, 4th)
        for (let floor = 1; floor <= 4; floor++) {
            const floorFlats = [];
            // 4 Flats per floor
            for (let flatNum = 1; flatNum <= 4; flatNum++) {
                const flatId = `${block}-${floor}0${flatNum}`;
                
                // Deterministic generation for consistency in layout demo
                const statusIndex = (floor * 3 + flatNum * 7) % 10;
                let status = 'occupied';
                if (statusIndex > 7) {
                    status = 'available';
                } else if (statusIndex === 5) {
                    status = 'reserved';
                }
                
                // Flat layout size
                const sizeIndex = (floor + flatNum) % 3;
                const type = flatTypes[sizeIndex];
                
                // Pricing
                const rentVal = (25000 + (floor * 3000) + (sizeIndex * 8000));
                
                // Features
                const featureIndex = (floor * flatNum) % featuresList.length;
                const featureKey = featuresList[featureIndex];
                
                floorFlats.push({
                    id: flatId,
                    number: `${floor}0${flatNum}`,
                    floor: floor,
                    type: type,
                    beds: sizeIndex + 2,
                    baths: sizeIndex === 0 ? 1 : 2,
                    price: rentVal,
                    status: status,
                    featureKey: featureKey
                });
            }
            data[block].push({
                floorLevel: floor,
                flats: floorFlats
            });
        }
    });
    return data;
};

// Parking spots dataset (24 Slots)
const generateParkingData = () => {
    const spots = [];
    // 24 slots (P1 to P24)
    for (let i = 1; i <= 24; i++) {
        // Deterministic occupancy
        const isOccupied = i % 2 !== 0 && i !== 12 && i !== 18;
        
        let allocatedTo = '';
        if (i <= 8) {
            allocatedTo = `Block A - Resident`;
        } else if (i <= 16) {
            allocatedTo = `Block B - Resident`;
        } else if (i <= 22) {
            allocatedTo = `Block C - Resident`;
        } else {
            allocatedTo = `Guest / Visitor`;
        }
        
        spots.push({
            id: `P-${String(i).padStart(2, '0')}`,
            spotNum: i,
            occupied: isOccupied,
            allocation: allocatedTo,
            isGuest: i > 22
        });
    }
    return spots;
};

const apartmentData = generateApartmentData();
const parkingData = generateParkingData();

// Render Floor structure dynamically
const renderInteractiveBlocks = () => {
    const blockContainer = document.getElementById('interactive-building-view');
    if (!blockContainer) return;
    
    blockContainer.innerHTML = '';
    const activeBlockData = apartmentData[appState.activeBlock];
    
    // Render from 4th floor down to 1st (reverse order for building layout)
    activeBlockData.slice().reverse().forEach(floorData => {
        const floorRow = document.createElement('div');
        floorRow.className = 'floor-row';
        
        // Floor Tag
        const floorLabel = document.createElement('div');
        floorLabel.className = 'floor-label';
        floorLabel.setAttribute('data-translate', `floor${floorData.floorLevel}`);
        floorLabel.textContent = translations[appState.currentLanguage][`floor${floorData.floorLevel}`];
        floorRow.appendChild(floorLabel);
        
        // Flats grid
        const flatsGrid = document.createElement('div');
        flatsGrid.className = 'floor-flats-grid';
        
        floorData.flats.forEach(flat => {
            const flatUnit = document.createElement('div');
            // Class list
            flatUnit.className = `flat-unit ${flat.status}`;
            if (appState.activeFlat && appState.activeFlat.id === flat.id) {
                flatUnit.classList.add('active-flat');
            }
            flatUnit.setAttribute('data-flat-id', flat.id);
            
            // Visual elements
            const flatNum = document.createElement('span');
            flatNum.className = 'flat-num';
            flatNum.textContent = flat.number;
            
            const statusDot = document.createElement('span');
            statusDot.className = `flat-status-dot ${flat.status}`;
            
            const flatType = document.createElement('span');
            flatType.className = 'flat-type-tag';
            flatType.textContent = flat.type;
            
            flatUnit.appendChild(flatNum);
            flatUnit.appendChild(statusDot);
            flatUnit.appendChild(flatType);
            
            // Hover / Click interaction
            flatUnit.addEventListener('click', () => {
                selectFlat(flat);
            });
            
            flatsGrid.appendChild(flatUnit);
        });
        
        floorRow.appendChild(flatsGrid);
        blockContainer.appendChild(floorRow);
    });
};

// Select and show flat details
const selectFlat = (flat) => {
    appState.activeFlat = flat;
    
    // Highlight active unit in DOM
    document.querySelectorAll('.flat-unit').forEach(el => {
        el.classList.remove('active-flat');
        if (el.getAttribute('data-flat-id') === flat.id) {
            el.classList.add('active-flat');
        }
    });
    
    const placeholder = document.getElementById('flat-placeholder');
    const detailsView = document.getElementById('flat-details-container');
    
    if (placeholder && detailsView) {
        placeholder.style.display = 'none';
        detailsView.style.display = 'block';
        
        // Fill data
        document.getElementById('det-flat-id').textContent = `${appState.activeBlock} - ${flat.number}`;
        
        const typeEl = document.getElementById('det-flat-type');
        typeEl.textContent = `${flat.beds} ${translations[appState.currentLanguage].bhkType}`;
        
        const statusEl = document.getElementById('det-flat-status');
        statusEl.className = `detail-value status-${flat.status}`;
        statusEl.textContent = translations[appState.currentLanguage][`${flat.status}Text`];
        
        const roomsEl = document.getElementById('det-flat-rooms');
        roomsEl.textContent = `${flat.beds} ${translations[appState.currentLanguage].bedText} / ${flat.baths} ${translations[appState.currentLanguage].bathText}`;
        
        const priceEl = document.getElementById('det-flat-price');
        priceEl.textContent = `${flat.price.toLocaleString()} ${translations[appState.currentLanguage].rentPkr}`;
        
        const featEl = document.getElementById('det-flat-feature');
        featEl.textContent = translations[appState.currentLanguage][flat.featureKey];
        
        // Populate inquiry fields if user clicks "Inquire"
        const inquiryBtn = document.getElementById('det-book-btn');
        if (inquiryBtn) {
            inquiryBtn.onclick = () => {
                const messageBox = document.getElementById('contact-message');
                const blockSelect = document.getElementById('contact-block');
                const floorSelect = document.getElementById('contact-floor');
                
                if (messageBox) {
                    const messageString = appState.currentLanguage === 'ur' 
                        ? `السلام علیکم! میں فلیٹ نمبر ${appState.activeBlock}-${flat.number} کی بکنگ اور تفصیلات کے بارے میں پوچھنا چاہتا ہوں۔`
                        : `Hi! I am interested in inquiring about Flat ${appState.activeBlock}-${flat.number} (${flat.type}, ${translations[appState.currentLanguage][flat.featureKey]}).`;
                    messageBox.value = messageString;
                }
                
                if (blockSelect) blockSelect.value = appState.activeBlock;
                if (floorSelect) floorSelect.value = flat.floor;
                
                document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
            };
        }
    }
};

// Render Parking Area Layout
const renderParkingLayout = () => {
    const lane1 = document.getElementById('parking-lane-1');
    const lane2 = document.getElementById('parking-lane-2');
    
    if (!lane1 || !lane2) return;
    
    lane1.innerHTML = '';
    lane2.innerHTML = '';
    
    parkingData.forEach((slot, index) => {
        const slotEl = document.createElement('div');
        slotEl.className = `parking-slot ${slot.occupied ? 'occupied' : 'vacant'}`;
        slotEl.setAttribute('data-slot-id', slot.id);
        
        const slotIdSpan = document.createElement('span');
        slotIdSpan.className = 'slot-id';
        slotIdSpan.textContent = slot.id;
        
        // Simple car icon svg placeholder
        const carIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        carIcon.setAttribute('class', 'slot-car');
        carIcon.setAttribute('viewBox', '0 0 24 48');
        
        // Path representing top view of a vehicle
        const carPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        carPath.setAttribute('d', 'M4 8 C 4 4, 20 4, 20 8 L 21 38 C 21 42, 3 42, 3 38 Z M 6 12 L 18 12 M 6 22 L 18 22 M 5 30 L 19 30');
        carIcon.appendChild(carPath);
        
        slotEl.appendChild(slotIdSpan);
        slotEl.appendChild(carIcon);
        
        slotEl.addEventListener('click', () => {
            selectParkingSlot(slot);
        });
        
        // First 12 in lane 1, next 12 in lane 2
        if (index < 12) {
            lane1.appendChild(slotEl);
        } else {
            lane2.appendChild(slotEl);
        }
    });
};

// Select parking slot details
const selectParkingSlot = (slot) => {
    appState.activeParkingSlot = slot;
    
    document.querySelectorAll('.parking-slot').forEach(el => {
        el.classList.remove('active-spot');
        if (el.getAttribute('data-slot-id') === slot.id) {
            el.classList.add('active-spot');
        }
    });
    
    const infoPanel = document.getElementById('parking-info-panel');
    const sidebarInstruct = document.getElementById('parking-sidebar-instruct');
    
    if (infoPanel && sidebarInstruct) {
        sidebarInstruct.style.display = 'none';
        infoPanel.classList.add('active');
        
        document.getElementById('park-det-id').textContent = slot.id;
        
        const statusEl = document.getElementById('park-det-status');
        statusEl.textContent = slot.occupied 
            ? (appState.currentLanguage === 'ur' ? 'گاڑی موجود ہے' : 'Occupied')
            : (appState.currentLanguage === 'ur' ? 'خالی ہے' : 'Vacant');
        statusEl.className = slot.occupied ? 'detail-value status-occupied' : 'detail-value status-available';
        
        const allocEl = document.getElementById('park-det-alloc');
        if (slot.isGuest) {
            allocEl.textContent = translations[appState.currentLanguage].guestSpot;
        } else {
            const blockName = slot.spotNum <= 8 ? 'A' : (slot.spotNum <= 16 ? 'B' : 'C');
            allocEl.textContent = `${translations[appState.currentLanguage].assignedToBlock} ${blockName}`;
        }
        
        const vehEl = document.getElementById('park-det-vehicle');
        vehEl.textContent = slot.occupied 
            ? translations[appState.currentLanguage].anyCar
            : translations[appState.currentLanguage].emptySpot;
    }
};

// Language Swapping Engine
const setLanguage = (lang) => {
    if (lang !== 'en' && lang !== 'ur') return;
    
    appState.currentLanguage = lang;
    
    // Toggle body classes for visual styling (e.g. Arabic font / RTL layout)
    if (lang === 'ur') {
        document.body.classList.remove('lang-en');
        document.body.classList.add('lang-ur');
    } else {
        document.body.classList.remove('lang-ur');
        document.body.classList.add('lang-en');
    }
    
    // Toggle navigation button styles
    const urBtn = document.getElementById('lang-btn-ur');
    const enBtn = document.getElementById('lang-btn-en');
    
    if (urBtn && enBtn) {
        if (lang === 'ur') {
            urBtn.classList.add('active');
            enBtn.classList.remove('active');
        } else {
            enBtn.classList.add('active');
            urBtn.classList.remove('active');
        }
    }
    
    // Update translation nodes in DOM
    const translatables = document.querySelectorAll('[data-translate]');
    translatables.forEach(node => {
        const key = node.getAttribute('data-translate');
        if (translations[lang][key]) {
            // If it contains a child HTML tag like span, replace with innerHTML carefully
            if (node.querySelector('span')) {
                // Parse out target inner text structure or just replace all
                node.innerHTML = translations[lang][key];
            } else {
                node.textContent = translations[lang][key];
            }
        }
    });
    
    // Update place holders
    const inputPlaceholders = [
        { id: 'contact-name-input', key: 'contactName' },
        { id: 'contact-phone-input', key: 'contactPhone' },
        { id: 'contact-email-input', key: 'contactEmail' },
        { id: 'contact-message', key: 'contactPlaceholderMsg' }
    ];
    
    inputPlaceholders.forEach(field => {
        const el = document.getElementById(field.id);
        if (el) {
            el.placeholder = translations[lang][field.key];
        }
    });
    
    // Rerender building grids and dynamic selections with updated language
    renderInteractiveBlocks();
    renderParkingLayout();
    
    if (appState.activeFlat) {
        selectFlat(appState.activeFlat);
    }
    if (appState.activeParkingSlot) {
        selectParkingSlot(appState.activeParkingSlot);
    }
};

// Form submission handler
const handleFormSubmission = (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name-input').value;
    const phone = document.getElementById('contact-phone-input').value;
    
    if (!name || !phone) {
        alert(appState.currentLanguage === 'ur' ? 'براہ کرم اپنا نام اور فون نمبر درج کریں!' : 'Please enter your name and phone number!');
        return;
    }
    
    // Visual feedback
    const formCard = document.getElementById('inquiry-form');
    if (formCard) {
        formCard.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: var(--status-available);">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="var(--status-available)" style="width: 64px; height: 64px; margin-bottom: 20px;">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <h3 style="margin-bottom: 10px; color: var(--accent-gold); font-size: 1.5rem;">
                    ${appState.currentLanguage === 'ur' ? 'انکوائری موصول ہو گئی!' : 'Inquiry Submitted Successfully!'}
                </h3>
                <p style="color: var(--text-secondary);">
                    ${translations[appState.currentLanguage].formSuccess}
                </p>
            </div>
        `;
    }
};

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial renders
    renderInteractiveBlocks();
    renderParkingLayout();
    
    // 2. Set default language (Urdu)
    setLanguage('ur');
    
    // 3. Connect block selector buttons
    const blockA = document.getElementById('btn-block-a');
    const blockB = document.getElementById('btn-block-b');
    const blockC = document.getElementById('btn-block-c');
    
    if (blockA && blockB && blockC) {
        const updateBlockActive = (blockKey, activeBtn, inactive1, inactive2) => {
            appState.activeBlock = blockKey;
            activeBtn.classList.add('active');
            inactive1.classList.remove('active');
            inactive2.classList.remove('active');
            appState.activeFlat = null; // Clear active flat detail
            
            const placeholder = document.getElementById('flat-placeholder');
            const detailsView = document.getElementById('flat-details-container');
            if (placeholder && detailsView) {
                placeholder.style.display = 'block';
                detailsView.style.display = 'none';
            }
            
            renderInteractiveBlocks();
        };
        
        blockA.addEventListener('click', () => updateBlockActive('A', blockA, blockB, blockC));
        blockB.addEventListener('click', () => updateBlockActive('B', blockB, blockA, blockC));
        blockC.addEventListener('click', () => updateBlockActive('C', blockC, blockA, blockB));
    }
    
    // 4. Connect language button click listeners
    const urToggle = document.getElementById('lang-btn-ur');
    const enToggle = document.getElementById('lang-btn-en');
    
    if (urToggle) urToggle.addEventListener('click', () => setLanguage('ur'));
    if (enToggle) enToggle.addEventListener('click', () => setLanguage('en'));
    
    // 5. Connect Form Handler
    const form = document.getElementById('inquiry-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmission);
    }
    
    // 6. Header Scroll visual modification
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
