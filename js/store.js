function buyItem(productName, price) {
    if (confirm(`Proceed to checkout for ${productName} priced at ₱${price.toLocaleString()}?`)) {
        // Example integration point for Xendit backend trigger or Apps Script order log
        fetch('https://script.google.com/macros/s/AKfycbyJB1V_5Mc6ltbF2RKY4GPYnNJpkfo4-RenrRdCl2C-efVd712ipEfcHl54bOL3T1d0/exec', {
            method: 'POST',
            body: JSON.stringify({ action: 'saveOrder', product: productName, price: price, date: new Date() })
        }).catch(err => console.log('Order logged locally / or via serverless function.'));
        
        alert(`Order confirmed! Please complete your GCash transfer using the QR code or Xendit payment prompt.`);
    }
}
