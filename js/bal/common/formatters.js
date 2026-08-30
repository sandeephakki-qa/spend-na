    // ════════════════════════════════════════════════════════════════
    //  BAL — js/bal/common/formatters.js
    //  Pure functions, no DOM. Extracted verbatim from js/app.js
    //  (batch 5 of restructure — see spend-na-restructure.md). Plain
    //  classic script, same global scope as app.js. Loaded before
    //  app.js. No logic changes, no renamed functions.
    //  NOTE: fmtINR/parseINR are also called BARE (not via APP.) from
    //  inline onfocus/onblur attributes in index.html — this only
    //  works because this file stays a classic script sharing global
    //  scope with app.js, same as batches 1-4. The deferred ES-module
    //  conversion batch must re-expose these on window or those two
    //  inline handlers will break.
    // ════════════════════════════════════════════════════════════════

    function _fmtDate(d) { try { return d instanceof Date && !isNaN(d) ? d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : ''; } catch(e) { return ''; } }
    function _fmtTime(d) { try { return d instanceof Date && !isNaN(d) ? d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : ''; } catch(e) { return ''; } }
    function _fmtMonth(d) { try { return d instanceof Date && !isNaN(d) ? d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : ''; } catch(e) { return ''; } }
    function fmt(n) { if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`; if (n >= 1000) return `₹${(n / 1000).toFixed(1)}k`; return `₹${n}`; }
    function fmtF(n) { return '₹' + (isFinite(+n) ? +n : 0).toLocaleString('en-IN'); }
    function fmtINR(n) { if (!n && n !== 0) return ''; return Number(n).toLocaleString('en-IN'); }
    function parseINR(s) { return parseFloat((String(s || '')).replace(/,/g, '')) || 0; }
    function offsetMonthStr(offset) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset); return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }); }
    function offsetMonthLong(offset) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset); return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); }
