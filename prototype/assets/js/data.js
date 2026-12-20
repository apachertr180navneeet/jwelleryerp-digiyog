/**
 * SwarnaERP - Core Data Store & LocalStorage Persistence
 */
window.ERP = window.ERP || {};

(function () {
  const STORAGE_KEY = 'swarna_erp_data_v1';

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function daysAgoISO(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function buildDefaultData() {
    const today = getTodayISO();
    const d1 = daysAgoISO(1);
    const d2 = daysAgoISO(2);
    const d5 = daysAgoISO(5);
    const d8 = daysAgoISO(8);

    return {
      meta: {
        version: '1.0.0',
        financialYear: '2026-27',
        lastUpdated: new Date().toISOString()
      },
      company: {
        name: 'Shreem Jewellers',
        tagline: 'BIS Hallmarked 916 & Diamond Jewellery',
        gstin: '27AABCS1429B1Z5',
        pan: 'AABCS1429B',
        bisLicense: 'HM/C-74102589',
        phone: '+91 98204 55120',
        email: 'accounts@shreemjewellers.in',
        address: '142, Zaveri Bazar, Kalbadevi Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400002',
        branches: [
          { id: 'BR01', name: 'Zaveri Bazar Main Showroom', code: 'ZB-MAIN', city: 'Mumbai', manager: 'Rajesh Verma', active: true },
          { id: 'BR02', name: 'Bandra West Boutique', code: 'BW-02', city: 'Mumbai', manager: 'Sneha Kulkarni', active: true }
        ]
      },
      rates: {
        gold24k: 7850.00,
        gold22k: 7195.00,
        gold20k: 6540.00,
        gold18k: 5890.00,
        gold14k: 4590.00,
        silver999: 94.50,
        silver925: 87.50,
        platinum950: 3200.00,
        updatedAt: today + ' 10:15 AM'
      },
      accountGroups: [
        { id: 'AG-01', name: 'Customer', code: 'CUST', nature: 'Assets', defaultDrCr: 'Dr', system: true, active: true },
        { id: 'AG-02', name: 'Supplier', code: 'SUPP', nature: 'Liabilities', defaultDrCr: 'Cr', system: true, active: true },
        { id: 'AG-03', name: 'Wholesaler', code: 'WHOL', nature: 'Liabilities', defaultDrCr: 'Cr', system: true, active: true },
        { id: 'AG-04', name: 'Karigar', code: 'KAR', nature: 'Liabilities', defaultDrCr: 'Cr', system: true, active: true },
        { id: 'AG-05', name: 'Bank', code: 'BNK', nature: 'Assets', defaultDrCr: 'Dr', system: true, active: true },
        { id: 'AG-06', name: 'Cash', code: 'CSH', nature: 'Assets', defaultDrCr: 'Dr', system: true, active: true },
        { id: 'AG-07', name: 'Expense', code: 'EXP', nature: 'Expenses', defaultDrCr: 'Dr', system: true, active: true },
        { id: 'AG-08', name: 'Income', code: 'INC', nature: 'Income', defaultDrCr: 'Cr', system: true, active: true }
      ],
      accounts: [
        { id: 'ACC-101', name: 'Ananya Sharma', code: 'CUST-001', group: 'Customer', mobile: '9820112233', altMobile: '', email: 'ananya.sharma@gmail.com', address: '402, Sea Breeze Apt, Worli', city: 'Mumbai', state: 'Maharashtra', pincode: '400018', gstin: '', pan: 'ABCPS1234K', bankDetails: '', openingBalance: 45000, balanceType: 'Dr', remarks: 'Regular bridal customer' },
        { id: 'ACC-102', name: 'Vikramaditya Mehta', code: 'CUST-002', group: 'Customer', mobile: '9819445566', altMobile: '022-26401122', email: 'v.mehta@mehtacorp.in', address: '18, Pali Hill, Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050', gstin: '27AADPM9981Q1Z2', pan: 'AADPM9981Q', bankDetails: '', openingBalance: 125000, balanceType: 'Dr', remarks: 'VIP Corporate buyer' },
        { id: 'ACC-103', name: 'Priya Patel', code: 'CUST-003', group: 'Customer', mobile: '9769001122', altMobile: '', email: 'priya.patel@yahoo.com', address: '12, Gokuldham Society, Goregaon', city: 'Mumbai', state: 'Maharashtra', pincode: '400063', gstin: '', pan: '', bankDetails: '', openingBalance: 0, balanceType: 'Dr', remarks: 'Gold scheme member' },
        { id: 'ACC-104', name: 'Riddhi Siddhi Bullion', code: 'SUPP-001', group: 'Supplier', mobile: '9820998877', altMobile: '', email: 'desk@rsbullion.com', address: '88, Dhanji Street, Zaveri Bazar', city: 'Mumbai', state: 'Maharashtra', pincode: '400003', gstin: '27AAACR5541M1Z9', pan: 'AAACR5541M', bankDetails: 'HDFC Bank - 502000114422', openingBalance: 380000, balanceType: 'Cr', remarks: '999 Fine Gold & Silver Bullion' },
        { id: 'ACC-105', name: 'Kundan Heritage Wholesalers', code: 'WHOL-001', group: 'Wholesaler', mobile: '9829112200', altMobile: '', email: 'orders@kundanheritage.in', address: 'Johari Bazar, Gate 2', city: 'Jaipur', state: 'Rajasthan', pincode: '302003', gstin: '08AAACK4412P1Z1', pan: 'AAACK4412P', bankDetails: 'ICICI Bank - 001205008811', openingBalance: 215000, balanceType: 'Cr', remarks: 'Polki & Jadau sets' },
        { id: 'ACC-106', name: 'Ramesh Soni Karigar', code: 'KAR-001', group: 'Karigar', mobile: '9867223344', altMobile: '', email: '', address: 'Gali No 4, Mumbadevi', city: 'Mumbai', state: 'Maharashtra', pincode: '400002', gstin: '', pan: 'BGHPS8821D', bankDetails: 'SBI - 30112244556', openingBalance: 32500, balanceType: 'Cr', fineBalanceGrams: 18.450, remarks: 'Specialist in Bridal Necklaces & Mangalsutra' },
        { id: 'ACC-107', name: 'Salim Bengal Goldsmith', code: 'KAR-002', group: 'Karigar', mobile: '9833556677', altMobile: '', email: '', address: '22, Shaikh Memon Street', city: 'Mumbai', state: 'Maharashtra', pincode: '400002', gstin: '', pan: 'DFLPS1190R', bankDetails: 'BOI - 012210110044', openingBalance: 18000, balanceType: 'Cr', fineBalanceGrams: 12.100, remarks: 'Antique Bangles & Jhumka' },
        { id: 'ACC-108', name: 'HDFC Bank - Zaveri Bazar', code: 'BNK-001', group: 'Bank', mobile: '18002026161', altMobile: '', email: 'zaveri.rm@hdfcbank.com', address: 'Zaveri Bazar Branch', city: 'Mumbai', state: 'Maharashtra', pincode: '400002', gstin: '', pan: '', bankDetails: 'A/C 50200077889901 | IFSC: HDFC0000142', openingBalance: 1485000, balanceType: 'Dr', remarks: 'Primary Current Account' },
        { id: 'ACC-109', name: 'Main Cash Counter', code: 'CSH-001', group: 'Cash', mobile: '', altMobile: '', email: '', address: 'Showroom Cash Till', city: 'Mumbai', state: 'Maharashtra', pincode: '400002', gstin: '', pan: '', bankDetails: '', openingBalance: 342500, balanceType: 'Dr', remarks: 'Daily retail cash counter' },
        { id: 'ACC-110', name: 'Making Labour Expense', code: 'EXP-001', group: 'Expense', mobile: '', altMobile: '', email: '', address: '', city: 'Mumbai', state: 'Maharashtra', pincode: '', gstin: '', pan: '', bankDetails: '', openingBalance: 64000, balanceType: 'Dr', remarks: 'Karigar making charges' },
        { id: 'ACC-111', name: 'Showroom Rent & Utilities', code: 'EXP-002', group: 'Expense', mobile: '', altMobile: '', email: '', address: '', city: 'Mumbai', state: 'Maharashtra', pincode: '', gstin: '', pan: '', bankDetails: '', openingBalance: 110000, balanceType: 'Dr', remarks: 'Monthly showroom overheads' },
        { id: 'ACC-112', name: 'Repairing & Polishing Income', code: 'INC-001', group: 'Income', mobile: '', altMobile: '', email: '', address: '', city: 'Mumbai', state: 'Maharashtra', pincode: '', gstin: '', pan: '', bankDetails: '', openingBalance: 28500, balanceType: 'Cr', remarks: 'Customer repair service charges' }
      ],
      categories: [
        { id: 'CAT-01', name: 'Necklace & Haar', code: 'NCK', hsn: '7113', active: true },
        { id: 'CAT-02', name: 'Bangles & Kada', code: 'BNG', hsn: '7113', active: true },
        { id: 'CAT-03', name: 'Rings', code: 'RNG', hsn: '7113', active: true },
        { id: 'CAT-04', name: 'Chains & Mangalsutra', code: 'CHN', hsn: '7113', active: true },
        { id: 'CAT-05', name: 'Earrings & Jhumka', code: 'EAR', hsn: '7113', active: true },
        { id: 'CAT-06', name: 'Bullion & Coins', code: 'BLN', hsn: '7108', active: true },
        { id: 'CAT-07', name: 'Silverware & Articles', code: 'SLV', hsn: '7114', active: true }
      ],
      metals: [
        { id: 'MET-01', name: 'Gold', code: 'AU', unit: 'Grams', active: true },
        { id: 'MET-02', name: 'Silver', code: 'AG', unit: 'Grams', active: true },
        { id: 'MET-03', name: 'Platinum', code: 'PT', unit: 'Grams', active: true },
        { id: 'MET-04', name: 'Other', code: 'OTH', unit: 'Grams', active: true }
      ],
      purities: [
        { id: 'PUR-01', metal: 'Gold', name: '24K / 999', karat: 24, touch: 99.90, rateKey: 'gold24k' },
        { id: 'PUR-02', metal: 'Gold', name: '22K / 916', karat: 22, touch: 91.60, rateKey: 'gold22k' },
        { id: 'PUR-03', metal: 'Gold', name: '20K / 833', karat: 20, touch: 83.30, rateKey: 'gold20k' },
        { id: 'PUR-04', metal: 'Gold', name: '18K / 750', karat: 18, touch: 75.00, rateKey: 'gold18k' },
        { id: 'PUR-05', metal: 'Gold', name: '14K / 585', karat: 14, touch: 58.50, rateKey: 'gold14k' },
        { id: 'PUR-06', metal: 'Silver', name: '999 Fine Silver', karat: 0, touch: 99.90, rateKey: 'silver999' },
        { id: 'PUR-07', metal: 'Silver', name: '925 Sterling', karat: 0, touch: 92.50, rateKey: 'silver925' },
        { id: 'PUR-08', metal: 'Platinum', name: 'PT 950', karat: 0, touch: 95.00, rateKey: 'platinum950' }
      ],
      stones: [
        { id: 'STN-01', name: 'Natural Diamond (VVS-EF)', unit: 'Carat', ratePerUnit: 62000, weightGramsPerUnit: 0.20 },
        { id: 'STN-02', name: 'Kundan / Polki', unit: 'Carat', ratePerUnit: 4500, weightGramsPerUnit: 0.20 },
        { id: 'STN-03', name: 'CZ / American Diamond', unit: 'Grams', ratePerUnit: 850, weightGramsPerUnit: 1.00 },
        { id: 'STN-04', name: 'Emerald / Ruby Beads', unit: 'Grams', ratePerUnit: 1200, weightGramsPerUnit: 1.00 }
      ],
      labourMasters: [
        { id: 'LBR-01', name: 'Standard Per Gram Making', type: 'Per Gram', rate: 550 },
        { id: 'LBR-02', name: 'Antique / Temple Work', type: 'Per Gram', rate: 850 },
        { id: 'LBR-03', name: 'Bridal Percentage Making', type: 'Percentage', rate: 12 },
        { id: 'LBR-04', name: 'Fixed Piece Making', type: 'Fixed', rate: 1500 }
      ],
      huidConfig: {
        hallmarkMandatory: true,
        huidMandatoryAboveGrams: 2.0,
        hallmarkCenterName: 'Mumbai BIS Assaying & Hallmarking Centre',
        defaultHallmarkChargePerPiece: 45
      },
      items: [
        { id: 'ITM-01', name: 'Bridal Kundan Necklace Set', code: 'GN-101', category: 'Necklace & Haar', metal: 'Gold', purity: '22K / 916', huidRequired: true, hallmarkRequired: true, labourType: 'Per Gram', labourRate: 850, defaultStone: 'Kundan / Polki', minStockGrams: 80 },
        { id: 'ITM-02', name: 'Antique Nakshi Gold Bangles (Pair)', code: 'GB-201', category: 'Bangles & Kada', metal: 'Gold', purity: '22K / 916', huidRequired: true, hallmarkRequired: true, labourType: 'Per Gram', labourRate: 750, defaultStone: 'None', minStockGrams: 60 },
        { id: 'ITM-03', name: 'Maharashtrian Vati Mangalsutra', code: 'GM-301', category: 'Chains & Mangalsutra', metal: 'Gold', purity: '22K / 916', huidRequired: true, hallmarkRequired: true, labourType: 'Per Gram', labourRate: 620, defaultStone: 'CZ / American Diamond', minStockGrams: 40 },
        { id: 'ITM-04', name: 'Diamond Solitaire Cocktail Ring', code: 'DR-401', category: 'Rings', metal: 'Gold', purity: '18K / 750', huidRequired: true, hallmarkRequired: true, labourType: 'Fixed', labourRate: 3500, defaultStone: 'Natural Diamond (VVS-EF)', minStockGrams: 15 },
        { id: 'ITM-05', name: 'Mens Nawabi Gold Chain', code: 'GC-501', category: 'Chains & Mangalsutra', metal: 'Gold', purity: '22K / 916', huidRequired: true, hallmarkRequired: true, labourType: 'Per Gram', labourRate: 480, defaultStone: 'None', minStockGrams: 50 },
        { id: 'ITM-06', name: 'Temple Jhumka Earrings', code: 'GE-601', category: 'Earrings & Jhumka', metal: 'Gold', purity: '22K / 916', huidRequired: true, hallmarkRequired: true, labourType: 'Per Gram', labourRate: 700, defaultStone: 'Emerald / Ruby Beads', minStockGrams: 30 },
        { id: 'ITM-07', name: '24K Laxmi Gold Coin (10g)', code: 'BC-701', category: 'Bullion & Coins', metal: 'Gold', purity: '24K / 999', huidRequired: false, hallmarkRequired: true, labourType: 'Fixed', labourRate: 600, defaultStone: 'None', minStockGrams: 50 },
        { id: 'ITM-08', name: 'Silver Nakshi Pooja Thali Set', code: 'ST-801', category: 'Silverware & Articles', metal: 'Silver', purity: '999 Fine Silver', huidRequired: false, hallmarkRequired: false, labourType: 'Per Gram', labourRate: 28, defaultStone: 'None', minStockGrams: 500 },
        { id: 'ITM-09', name: 'Sterling Silver Bridal Payal', code: 'SP-802', category: 'Silverware & Articles', metal: 'Silver', purity: '925 Sterling', huidRequired: false, hallmarkRequired: false, labourType: 'Per Gram', labourRate: 35, defaultStone: 'CZ / American Diamond', minStockGrams: 300 },
        { id: 'ITM-10', name: 'Platinum Love Band Pair', code: 'PT-901', category: 'Rings', metal: 'Platinum', purity: 'PT 950', huidRequired: true, hallmarkRequired: true, labourType: 'Fixed', labourRate: 4500, defaultStone: 'Natural Diamond (VVS-EF)', minStockGrams: 10 }
      ],
      tags: [
        { id: 'TAG-1001', barcode: '8901001001', itemId: 'ITM-01', itemName: 'Bridal Kundan Necklace Set', metal: 'Gold', purity: '22K / 916', grossWeight: 54.800, stoneWeight: 6.200, netWeight: 48.600, stoneValue: 18500, labourType: 'Per Gram', labourRate: 850, makingCharges: 41310, mrp: 421500, huid: 'HM916K101', hallmark: 'BIS-916-ZB1', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d8 },
        { id: 'TAG-1002', barcode: '8901001002', itemId: 'ITM-02', itemName: 'Antique Nakshi Gold Bangles (Pair)', metal: 'Gold', purity: '22K / 916', grossWeight: 42.350, stoneWeight: 0.000, netWeight: 42.350, stoneValue: 0, labourType: 'Per Gram', labourRate: 750, makingCharges: 31762.50, mrp: 346500, huid: 'HM916K102', hallmark: 'BIS-916-ZB2', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d8 },
        { id: 'TAG-1003', barcode: '8901001003', itemId: 'ITM-03', itemName: 'Maharashtrian Vati Mangalsutra', metal: 'Gold', purity: '22K / 916', grossWeight: 26.400, stoneWeight: 1.800, netWeight: 24.600, stoneValue: 1500, labourType: 'Per Gram', labourRate: 620, makingCharges: 15252, mrp: 199500, huid: 'HM916K103', hallmark: 'BIS-916-ZB3', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d5 },
        { id: 'TAG-1004', barcode: '8901001004', itemId: 'ITM-04', itemName: 'Diamond Solitaire Cocktail Ring', metal: 'Gold', purity: '18K / 750', grossWeight: 6.450, stoneWeight: 0.450, netWeight: 6.000, stoneValue: 78000, labourType: 'Fixed', labourRate: 3500, makingCharges: 3500, mrp: 120500, huid: 'HM750K104', hallmark: 'BIS-750-ZB4', status: 'In Stock', branch: 'Bandra West Boutique', createdAt: d5 },
        { id: 'TAG-1005', barcode: '8901001005', itemId: 'ITM-05', itemName: 'Mens Nawabi Gold Chain', metal: 'Gold', purity: '22K / 916', grossWeight: 32.100, stoneWeight: 0.000, netWeight: 32.100, stoneValue: 0, labourType: 'Per Gram', labourRate: 480, makingCharges: 15408, mrp: 253800, huid: 'HM916K105', hallmark: 'BIS-916-ZB5', status: 'Sold', branch: 'Zaveri Bazar Main Showroom', createdAt: d5 },
        { id: 'TAG-1006', barcode: '8901001006', itemId: 'ITM-06', itemName: 'Temple Jhumka Earrings', metal: 'Gold', purity: '22K / 916', grossWeight: 18.900, stoneWeight: 1.400, netWeight: 17.500, stoneValue: 2200, labourType: 'Per Gram', labourRate: 700, makingCharges: 12250, mrp: 144500, huid: 'HM916K106', hallmark: 'BIS-916-ZB6', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d2 },
        { id: 'TAG-1007', barcode: '8901001007', itemId: 'ITM-07', itemName: '24K Laxmi Gold Coin (10g)', metal: 'Gold', purity: '24K / 999', grossWeight: 10.000, stoneWeight: 0.000, netWeight: 10.000, stoneValue: 0, labourType: 'Fixed', labourRate: 600, makingCharges: 600, mrp: 81450, huid: '', hallmark: 'MMTC-999', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d2 },
        { id: 'TAG-1008', barcode: '8901001008', itemId: 'ITM-08', itemName: 'Silver Nakshi Pooja Thali Set', metal: 'Silver', purity: '999 Fine Silver', grossWeight: 485.000, stoneWeight: 0.000, netWeight: 485.000, stoneValue: 0, labourType: 'Per Gram', labourRate: 28, makingCharges: 13580, mrp: 61200, huid: '', hallmark: '999-AG', status: 'In Stock', branch: 'Zaveri Bazar Main Showroom', createdAt: d1 },
        { id: 'TAG-1009', barcode: '8901001009', itemId: 'ITM-09', itemName: 'Sterling Silver Bridal Payal', metal: 'Silver', purity: '925 Sterling', grossWeight: 142.500, stoneWeight: 4.500, netWeight: 138.000, stoneValue: 1800, labourType: 'Per Gram', labourRate: 35, makingCharges: 4830, mrp: 19250, huid: '', hallmark: '925-AG', status: 'Sold', branch: 'Zaveri Bazar Main Showroom', createdAt: d1 },
        { id: 'TAG-1010', barcode: '8901001010', itemId: 'ITM-02', itemName: 'Antique Nakshi Gold Bangles (Pair)', metal: 'Gold', purity: '22K / 916', grossWeight: 38.500, stoneWeight: 0.000, netWeight: 38.500, stoneValue: 0, labourType: 'Per Gram', labourRate: 750, makingCharges: 28875, mrp: 315000, huid: 'HM916K110', hallmark: 'BIS-916-ZB10', status: 'Under Repair', branch: 'Zaveri Bazar Main Showroom', createdAt: d1 }
      ],
      sales: [
        {
          id: 'INV-2627-001',
          date: today,
          customerId: 'ACC-101',
          customerName: 'Ananya Sharma',
          mobile: '9820112233',
          address: '402, Sea Breeze Apt, Worli, Mumbai',
          gstin: '',
          paymentMode: 'UPI + Card',
          status: 'Posted',
          items: [
            { tagId: 'TAG-1005', itemName: 'Mens Nawabi Gold Chain', metal: 'Gold', purity: '22K / 916', huid: 'HM916K105', pcs: 1, grossWeight: 32.100, stoneWeight: 0, netWeight: 32.100, metalRate: 7195, metalAmount: 230959.50, labourType: 'Per Gram', labourRate: 480, labourAmount: 15408.00, stoneValue: 0, discount: 1367.50, gstRate: 3, gstAmount: 7350.00, lineTotal: 252350.00 }
          ],
          payments: [
            { mode: 'UPI', amount: 100000 },
            { mode: 'Card', amount: 152350 }
          ],
          advanceAdjusted: 0,
          roundOff: 0,
          grandTotal: 252350.00,
          estimatedProfit: 18400
        },
        {
          id: 'INV-2627-002',
          date: today,
          customerId: 'ACC-103',
          customerName: 'Priya Patel',
          mobile: '9769001122',
          address: '12, Gokuldham Society, Goregaon, Mumbai',
          gstin: '',
          paymentMode: 'Cash',
          status: 'Posted',
          items: [
            { tagId: 'TAG-1009', itemName: 'Sterling Silver Bridal Payal', metal: 'Silver', purity: '925 Sterling', huid: '', pcs: 1, grossWeight: 142.500, stoneWeight: 4.500, netWeight: 138.000, metalRate: 87.50, metalAmount: 12075.00, labourType: 'Per Gram', labourRate: 35, labourAmount: 4830.00, stoneValue: 1800, discount: 205.00, gstRate: 3, gstAmount: 555.00, lineTotal: 19055.00 }
          ],
          payments: [
            { mode: 'Cash', amount: 19055 }
          ],
          advanceAdjusted: 0,
          roundOff: 0,
          grandTotal: 19055.00,
          estimatedProfit: 2950
        },
        {
          id: 'INV-2627-003',
          date: d2,
          customerId: 'ACC-102',
          customerName: 'Vikramaditya Mehta',
          mobile: '9819445566',
          address: '18, Pali Hill, Bandra West, Mumbai',
          gstin: '27AADPM9981Q1Z2',
          paymentMode: 'Bank',
          status: 'Posted',
          items: [
            { tagId: '', itemName: '24K Laxmi Gold Coin (10g)', metal: 'Gold', purity: '24K / 999', huid: '', pcs: 2, grossWeight: 20.000, stoneWeight: 0, netWeight: 20.000, metalRate: 7850, metalAmount: 157000.00, labourType: 'Fixed', labourRate: 600, labourAmount: 1200.00, stoneValue: 0, discount: 0, gstRate: 3, gstAmount: 4746.00, lineTotal: 162946.00 }
          ],
          payments: [
            { mode: 'Bank', amount: 162946 }
          ],
          advanceAdjusted: 0,
          roundOff: 0,
          grandTotal: 162946.00,
          estimatedProfit: 4200
        }
      ],
      purchases: [
        {
          id: 'PUR-2627-001',
          date: today,
          supplierId: 'ACC-104',
          supplierName: 'Riddhi Siddhi Bullion',
          invoiceRef: 'RSB/26-27/882',
          settlementMode: 'Bank',
          status: 'Posted',
          items: [
            { itemName: '24K Gold Bullion Bar (999)', metal: 'Gold', purity: '24K / 999', touch: 99.9, grossWeight: 50.000, stoneWeight: 0, netWeight: 50.000, rate: 7780, labourCharges: 0, otherCharges: 250, gstRate: 3, gstAmount: 11677.50, total: 400927.50 }
          ],
          grandTotal: 400927.50
        },
        {
          id: 'PUR-2627-002',
          date: d5,
          supplierId: 'ACC-105',
          supplierName: 'Kundan Heritage Wholesalers',
          invoiceRef: 'KHW/JPR/119',
          settlementMode: 'Credit',
          status: 'Posted',
          items: [
            { itemName: 'Bridal Kundan Necklace Set', metal: 'Gold', purity: '22K / 916', touch: 91.6, grossWeight: 54.800, stoneWeight: 6.200, netWeight: 48.600, rate: 7120, labourCharges: 24300, otherCharges: 12000, gstRate: 3, gstAmount: 11470.00, total: 393802.00 }
          ],
          grandTotal: 393802.00
        }
      ],
      karigarIssues: [
        {
          id: 'KIS-001',
          date: d5,
          karigarId: 'ACC-106',
          karigarName: 'Ramesh Soni Karigar',
          item: 'Bridal Kundan Necklace Set (Custom Order)',
          pieces: 1,
          metal: 'Gold',
          purity: '24K / 999',
          touch: 99.9,
          grossWeight: 52.000,
          stoneWeight: 0.000,
          fineWeight: 51.948,
          expectedReturnDate: daysAgoISO(-3),
          status: 'Pending',
          remarks: '22K finish required with kundan setting'
        },
        {
          id: 'KIS-002',
          date: d8,
          karigarId: 'ACC-107',
          karigarName: 'Salim Bengal Goldsmith',
          item: 'Antique Nakshi Gold Bangles (Pair)',
          pieces: 2,
          metal: 'Gold',
          purity: '24K / 999',
          touch: 99.9,
          grossWeight: 40.000,
          stoneWeight: 0.000,
          fineWeight: 39.960,
          expectedReturnDate: d1,
          status: 'Received',
          remarks: 'Completed and received'
        }
      ],
      karigarReceives: [
        {
          id: 'KRC-001',
          date: d1,
          karigarId: 'ACC-107',
          karigarName: 'Salim Bengal Goldsmith',
          issueRef: 'KIS-002',
          item: 'Antique Nakshi Gold Bangles (Pair)',
          pieces: 2,
          grossWeight: 42.350,
          touch: 91.6,
          stonePcs: 0,
          stoneWeight: 0.000,
          stoneAmount: 0,
          netWeight: 42.350,
          fineMetal: 38.793,
          labourQty: 42.350,
          labourRate: 520,
          labourAmount: 22022.00,
          otherCharges: 450,
          adjustment: 0,
          settlementType: 'Cash + Fine Balance'
        }
      ],
      receipts: [
        { id: 'RCP-001', date: today, accountId: 'ACC-101', accountName: 'Ananya Sharma', voucherType: 'Customer Advance', entries: [{ mode: 'UPI', amount: 25000, ref: 'UPI/41290011' }], totalAmount: 25000, remarks: 'Advance for custom bridal ring' },
        { id: 'RCP-002', date: d2, accountId: 'ACC-102', accountName: 'Vikramaditya Mehta', voucherType: 'Receipt', entries: [{ mode: 'Bank', amount: 162946, ref: 'NEFT/HDFC9912' }], totalAmount: 162946, remarks: 'Against INV-2627-003' }
      ],
      payments: [
        { id: 'PAY-001', date: today, accountId: 'ACC-104', accountName: 'Riddhi Siddhi Bullion', voucherType: 'Supplier Payment', entries: [{ mode: 'Bank', amount: 200000, ref: 'RTGS/HDFC8821' }], totalAmount: 200000, remarks: 'Part payment for bullion purchase' },
        { id: 'PAY-002', date: d1, accountId: 'ACC-107', accountName: 'Salim Bengal Goldsmith', voucherType: 'Karigar Payment', entries: [{ mode: 'Cash', amount: 15000, ref: 'CASH-TILL' }], totalAmount: 15000, remarks: 'Labour advance settlement' }
      ],
      otherVouchers: [
        { id: 'SRT-001', type: 'Sales Return', date: d2, accountId: 'ACC-101', accountName: 'Ananya Sharma', item: '22K Stud Earrings', weightGrams: 4.200, amount: 31500, status: 'Posted', remarks: 'Size exchange return' },
        { id: 'PRT-001', type: 'Purchase Return', date: d5, accountId: 'ACC-105', accountName: 'Kundan Heritage Wholesalers', item: 'Defective Polki Pendant', weightGrams: 12.500, amount: 94500, status: 'Posted', remarks: 'Stone setting defect' },
        { id: 'JRN-001', type: 'Journal Voucher', date: d1, accountId: 'ACC-111', accountName: 'Showroom Rent & Utilities', item: 'Monthly Showroom Rent', weightGrams: 0, amount: 55000, status: 'Posted', remarks: 'Rent provision for current month' },
        { id: 'CNT-001', type: 'Contra Voucher', date: today, accountId: 'ACC-108', accountName: 'HDFC Bank - Zaveri Bazar', item: 'Cash Deposit to Bank', weightGrams: 0, amount: 150000, status: 'Posted', remarks: 'Deposited retail cash to HDFC' },
        { id: 'RPI-001', type: 'Repair Issue', date: d1, accountId: 'ACC-101', accountName: 'Ananya Sharma', item: 'Antique Nakshi Gold Bangles (Pair)', weightGrams: 38.500, amount: 0, status: 'Posted', remarks: 'Polishing & screw tightening' },
        { id: 'RPR-001', type: 'Repair Receive', date: today, accountId: 'ACC-101', accountName: 'Ananya Sharma', item: 'Antique Nakshi Gold Bangles (Pair)', weightGrams: 38.480, amount: 850, status: 'Posted', remarks: 'Polished and ready for delivery' },
        { id: 'ORD-001', type: 'Customer Order', date: d2, accountId: 'ACC-102', accountName: 'Vikramaditya Mehta', item: '22K Custom Gold Haar (65g)', weightGrams: 65.000, amount: 520000, status: 'Pending', remarks: 'Wedding order - delivery next week' },
        { id: 'ODL-001', type: 'Order Delivery', date: d5, accountId: 'ACC-103', accountName: 'Priya Patel', item: '22K Gold Nose Pin', weightGrams: 1.250, amount: 10200, status: 'Posted', remarks: 'Delivered against advance' },
        { id: 'STF-001', type: 'Stock Transfer', date: d1, accountId: 'ACC-109', accountName: 'Bandra West Boutique', item: 'Diamond Solitaire Cocktail Ring', weightGrams: 6.450, amount: 120500, status: 'Posted', remarks: 'Transferred TAG-1004 to Bandra branch' },
        { id: 'OPS-001', type: 'Opening Stock', date: '2026-04-01', accountId: 'ACC-109', accountName: 'Opening Inventory', item: '22K & 24K Gold Opening Stock', weightGrams: 420.500, amount: 3050000, status: 'Posted', remarks: 'FY 2026-27 Opening Gold Stock' }
      ],
      settings: {
        voucherSeries: [
          { module: 'Sales Invoice', prefix: 'INV-2627-', nextNumber: 4, padding: 3 },
          { module: 'Purchase Voucher', prefix: 'PUR-2627-', nextNumber: 3, padding: 3 },
          { module: 'Karigar Issue', prefix: 'KIS-', nextNumber: 3, padding: 3 },
          { module: 'Karigar Receive', prefix: 'KRC-', nextNumber: 2, padding: 3 },
          { module: 'Receipt Voucher', prefix: 'RCP-', nextNumber: 3, padding: 3 },
          { module: 'Payment Voucher', prefix: 'PAY-', nextNumber: 3, padding: 3 }
        ],
        gst: {
          jewelleryGstPercent: 3.0,
          makingOnlyGstPercent: 5.0,
          bullionGstPercent: 3.0,
          cgstSgstSplit: true
        },
        barcode: {
          prefix: '8901',
          labelWidthMm: 50,
          labelHeightMm: 25,
          showRateOnTag: false,
          showHuidOnTag: true
        },
        invoiceTemplate: 'A4 Classic',
        users: [
          { id: 'USR-01', name: 'Rajesh Verma', email: 'rajesh@shreemjewellers.in', password: '123', role: 'Admin', branch: 'All Branches', active: true },
          { id: 'USR-02', name: 'Sneha Kulkarni', email: 'sneha@shreemjewellers.in', password: '123', role: 'Showroom Manager', branch: 'Bandra West Boutique', active: true },
          { id: 'USR-03', name: 'Amit Joshi', email: 'amit@shreemjewellers.in', password: '123', role: 'Billing Cashier', branch: 'Zaveri Bazar Main Showroom', active: true },
          { id: 'USR-04', name: 'Ramesh Soni', email: 'ramesh@shreemjewellers.in', password: '123', role: 'Karigar Supervisor', branch: 'Zaveri Bazar Main Showroom', active: true }
        ],
        roles: [
          { role: 'Admin', permissions: 'Full Access (All 13 Modules & Settings)', modules: ['dashboard', 'accounts', 'items', 'tagging', 'sales', 'purchase', 'karigar', 'receipts', 'vouchers', 'inventory', 'accounting', 'reports', 'settings'] },
          { role: 'Showroom Manager', permissions: 'Operations, Sales, Purchase, Karigar, Stock & Reports', modules: ['dashboard', 'accounts', 'items', 'tagging', 'sales', 'purchase', 'karigar', 'receipts', 'vouchers', 'inventory', 'reports'] },
          { role: 'Billing Cashier', permissions: 'Dashboard, Retail Sales, Tag Lookup, Receipts & Customers', modules: ['dashboard', 'accounts', 'tagging', 'sales', 'receipts'] },
          { role: 'Karigar Supervisor', permissions: 'Dashboard, Karigar Job Work, Tagging & Inventory', modules: ['dashboard', 'tagging', 'karigar', 'inventory'] }
        ]
      }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = buildDefaultData();
        // Ensure new RBAC fields exist for existing localStorage snapshots
        if (parsed.settings && parsed.settings.roles) {
          parsed.settings.roles.forEach(r => {
            if (!r.modules) {
              const dRole = def.settings.roles.find(dr => dr.role === r.role);
              r.modules = dRole ? dRole.modules : ['dashboard'];
            }
          });
        }
        if (parsed.company && (!parsed.company.name || parsed.company.name.includes('Shree Ganesh') || parsed.company.name === 'Shreem Jewellery Pvt. Ltd.')) {
          parsed.company.name = 'Shreem Jewellers';
        }
        if (parsed.settings && parsed.settings.users) {
          parsed.settings.users.forEach(u => {
            if (!u.password) u.password = '123';
            if (u.email && u.email.includes('shreeganeshjewellers.in')) {
              u.email = u.email.replace('shreeganeshjewellers.in', 'shreemjewellers.in');
            }
          });
        }
        if (!parsed.accountGroups || !parsed.accountGroups.length) {
          parsed.accountGroups = def.accountGroups;
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse stored ERP data, loading defaults.', e);
    }
    const def = buildDefaultData();
    save(def);
    return def;
  }

  function save(data) {
    try {
      data.meta.lastUpdated = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save ERP data to LocalStorage.', e);
    }
  }

  function reset() {
    const def = buildDefaultData();
    save(def);
    return def;
  }

  window.ERP.Store = {
    STORAGE_KEY,
    getTodayISO,
    daysAgoISO,
    load,
    save,
    reset
  };
})();
