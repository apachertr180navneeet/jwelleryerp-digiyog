/**
 * SwarnaERP - Jewellery Weight, Billing & Accounting Calculations
 */
window.ERP = window.ERP || {};

(function () {
  function round2(num) {
    return Math.round((Number(num) || 0) * 100) / 100;
  }

  function round3(num) {
    return Math.round((Number(num) || 0) * 1000) / 1000;
  }

  function formatINR(num, decimals = 2) {
    const val = Number(num) || 0;
    return '₹' + val.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatWeight(grams, decimals = 3) {
    const val = Number(grams) || 0;
    return val.toFixed(decimals) + ' g';
  }

  function calcNetWeight(grossWeight, stoneWeight) {
    const g = Number(grossWeight) || 0;
    const s = Number(stoneWeight) || 0;
    return round3(Math.max(0, g - s));
  }

  function calcMetalAmount(netWeight, metalRate) {
    return round2((Number(netWeight) || 0) * (Number(metalRate) || 0));
  }

  function calcLabourAmount(labourType, labourRate, netWeight, metalAmount, pcs = 1) {
    const rate = Number(labourRate) || 0;
    const nw = Number(netWeight) || 0;
    const ma = Number(metalAmount) || 0;
    const p = Number(pcs) || 1;
    switch (labourType) {
      case 'Per Gram':
        return round2(nw * rate);
      case 'Percentage':
        return round2((ma * rate) / 100);
      case 'Fixed':
        return round2(rate * p);
      default:
        return round2(nw * rate);
    }
  }

  function calcFineMetal(netWeight, touchPercent) {
    return round3(((Number(netWeight) || 0) * (Number(touchPercent) || 0)) / 100);
  }

  function calcSalesLine(line) {
    const pcs = Number(line.pcs) || 1;
    const grossWeight = Number(line.grossWeight) || 0;
    const stoneWeight = Number(line.stoneWeight) || 0;
    const netWeight = calcNetWeight(grossWeight, stoneWeight);
    const metalRate = Number(line.metalRate) || 0;
    const metalAmount = calcMetalAmount(netWeight, metalRate);
    const labourAmount = line.labourOverride !== undefined && line.labourOverride !== null && line.labourOverride !== ''
      ? round2(line.labourOverride)
      : calcLabourAmount(line.labourType || 'Per Gram', line.labourRate || 0, netWeight, metalAmount, pcs);
    const stoneValue = round2(line.stoneValue || 0);
    const discount = round2(line.discount || 0);
    const gstRate = line.gstRate !== undefined ? Number(line.gstRate) : 3;
    const taxable = Math.max(0, round2(metalAmount + labourAmount + stoneValue - discount));
    const gstAmount = round2((taxable * gstRate) / 100);
    const lineTotal = round2(taxable + gstAmount);

    return {
      ...line,
      pcs,
      grossWeight: round3(grossWeight),
      stoneWeight: round3(stoneWeight),
      netWeight,
      metalRate: round2(metalRate),
      metalAmount,
      labourAmount,
      stoneValue,
      discount,
      gstRate,
      gstAmount,
      lineTotal
    };
  }

  function getRateForPurity(data, metal, purityName) {
    const purities = data.purities || [];
    const found = purities.find(p => p.metal === metal && p.name === purityName);
    if (found && data.rates[found.rateKey] !== undefined) {
      return Number(data.rates[found.rateKey]);
    }
    if (metal === 'Gold') return Number(data.rates.gold22k || 7195);
    if (metal === 'Silver') return Number(data.rates.silver999 || 94.5);
    if (metal === 'Platinum') return Number(data.rates.platinum950 || 3200);
    return 0;
  }

  function getTouchForPurity(data, metal, purityName) {
    const found = (data.purities || []).find(p => p.metal === metal && p.name === purityName);
    return found ? Number(found.touch) : 91.6;
  }

  /**
   * Computes dynamic ledger balance (Dr positive, Cr negative) for any account
   */
  function getAccountLedgerEntries(data, accountId) {
    const acc = (data.accounts || []).find(a => a.id === accountId);
    if (!acc) return { opening: 0, entries: [], closing: 0, closingType: 'Dr' };

    const entries = [];
    const openSigned = acc.balanceType === 'Cr' ? -Number(acc.openingBalance || 0) : Number(acc.openingBalance || 0);

    // Sales: Customer Dr (+), Cash/Bank Dr (+) if paid immediately?
    // For clarity in party ledger: Sales invoice debits Customer; Receipt credits Customer.
    (data.sales || []).forEach(s => {
      if (s.status === 'Draft') return;
      if (s.customerId === accountId) {
        entries.push({ date: s.date, ref: s.id, type: 'Sales Invoice', particulars: `Retail Sales (${s.items.length} item/s)`, dr: Number(s.grandTotal || 0), cr: 0 });
        const paid = (s.payments || []).reduce((sum, p) => sum + Number(p.amount || 0), 0);
        if (paid > 0) {
          entries.push({ date: s.date, ref: s.id, type: 'Receipt (Invoice)', particulars: `Payment via ${s.paymentMode}`, dr: 0, cr: paid });
        }
      }
      if (acc.group === 'Cash' || acc.group === 'Bank') {
        (s.payments || []).forEach(p => {
          if ((acc.group === 'Cash' && p.mode === 'Cash') || (acc.group === 'Bank' && ['Bank', 'UPI', 'Card', 'Cheque'].includes(p.mode))) {
            entries.push({ date: s.date, ref: s.id, type: 'Sales Receipt', particulars: `${s.customerName} (${p.mode})`, dr: Number(p.amount || 0), cr: 0 });
          }
        });
      }
    });

    // Purchases: Supplier Cr (-)
    (data.purchases || []).forEach(p => {
      if (p.status === 'Draft') return;
      if (p.supplierId === accountId) {
        entries.push({ date: p.date, ref: p.id, type: 'Purchase', particulars: `Purchase Ref: ${p.invoiceRef || p.id}`, dr: 0, cr: Number(p.grandTotal || 0) });
        if (p.settlementMode === 'Cash' || p.settlementMode === 'Bank') {
          entries.push({ date: p.date, ref: p.id, type: 'Purchase Settlement', particulars: `Paid via ${p.settlementMode}`, dr: Number(p.grandTotal || 0), cr: 0 });
        }
      }
      if ((acc.group === 'Cash' && p.settlementMode === 'Cash') || (acc.group === 'Bank' && p.settlementMode === 'Bank')) {
        entries.push({ date: p.date, ref: p.id, type: 'Purchase Payment', particulars: `${p.supplierName}`, dr: 0, cr: Number(p.grandTotal || 0) });
      }
    });

    // Receipts: Party Cr (-), Cash/Bank Dr (+)
    (data.receipts || []).forEach(r => {
      if (r.accountId === accountId) {
        entries.push({ date: r.date, ref: r.id, type: r.voucherType, particulars: r.remarks || 'Receipt Voucher', dr: 0, cr: Number(r.totalAmount || 0) });
      }
      if (acc.group === 'Cash' || acc.group === 'Bank') {
        (r.entries || []).forEach(e => {
          if ((acc.group === 'Cash' && e.mode === 'Cash') || (acc.group === 'Bank' && ['Bank', 'UPI', 'Card', 'Cheque'].includes(e.mode))) {
            entries.push({ date: r.date, ref: r.id, type: r.voucherType, particulars: `${r.accountName} (${e.mode})`, dr: Number(e.amount || 0), cr: 0 });
          }
        });
      }
    });

    // Payments: Party Dr (+), Cash/Bank Cr (-)
    (data.payments || []).forEach(p => {
      if (p.accountId === accountId) {
        entries.push({ date: p.date, ref: p.id, type: p.voucherType, particulars: p.remarks || 'Payment Voucher', dr: Number(p.totalAmount || 0), cr: 0 });
      }
      if (acc.group === 'Cash' || acc.group === 'Bank') {
        (p.entries || []).forEach(e => {
          if ((acc.group === 'Cash' && e.mode === 'Cash') || (acc.group === 'Bank' && ['Bank', 'UPI', 'Card', 'Cheque'].includes(e.mode))) {
            entries.push({ date: p.date, ref: p.id, type: p.voucherType, particulars: `${p.accountName} (${e.mode})`, dr: 0, cr: Number(e.amount || 0) });
          }
        });
      }
    });

    // Karigar Receives: Karigar Cr (-) for labour + other charges
    (data.karigarReceives || []).forEach(k => {
      if (k.karigarId === accountId) {
        const amt = Number(k.labourAmount || 0) + Number(k.otherCharges || 0) + Number(k.stoneAmount || 0) - Number(k.adjustment || 0);
        entries.push({ date: k.date, ref: k.id, type: 'Karigar Receive', particulars: `Making: ${k.item} (${k.netWeight}g)`, dr: 0, cr: round2(amt) });
      }
    });

    entries.sort((a, b) => a.date.localeCompare(b.date));

    let running = openSigned;
    const withBalance = entries.map(e => {
      running = round2(running + e.dr - e.cr);
      return {
        ...e,
        balance: Math.abs(running),
        balanceType: running >= 0 ? 'Dr' : 'Cr'
      };
    });

    return {
      opening: Math.abs(openSigned),
      openingType: openSigned >= 0 ? 'Dr' : 'Cr',
      entries: withBalance,
      closing: Math.abs(running),
      closingType: running >= 0 ? 'Dr' : 'Cr',
      closingSigned: running
    };
  }

  window.ERP.Calc = {
    round2,
    round3,
    formatINR,
    formatWeight,
    calcNetWeight,
    calcMetalAmount,
    calcLabourAmount,
    calcFineMetal,
    calcSalesLine,
    getRateForPurity,
    getTouchForPurity,
    getAccountLedgerEntries
  };
})();
